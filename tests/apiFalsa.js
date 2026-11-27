// ============================================================
// API falsa para las pruebas (mock de window.fetch)
// Responde como el backend real: mismas rutas, codigos HTTP, mensajes y
// permisos por rol, pero con los datos en memoria. Asi las pruebas no
// necesitan el backend ni MySQL encendidos.
// ============================================================

import { categorias, productosIniciales } from "./datosPrueba";

// Debe coincidir con VITE_API_URL definida para las pruebas en karma.conf.cjs
export const URL_API = "http://api.prueba/api/v1";

const CUPONES = { MALADA33: 33, BLACKFRIDAY: 50, XMAS2026: 44 };
const DIRECCION = { fechaNacimiento: null, activo: true, region: "Región Metropolitana", comuna: "Providencia", direccion: "Av. Providencia 2150" };

export const USUARIOS = {
    admin: { ...DIRECCION, id: 1, run: "190110222", nombre: "Luis Felipe", apellidos: "Mallada", correo: "pipemallada@duoc.cl", clave: "Hike2026", rol: "ADMINISTRADOR" },
    vendedor: { ...DIRECCION, id: 2, run: "111111111", nombre: "Victor", apellidos: "Soto Vera", correo: "vendedor@duoc.cl", clave: "Vende2026", rol: "VENDEDOR" },
    cliente: {
        ...DIRECCION, id: 3, run: "212345679", nombre: "Camila", apellidos: "Rojas Soto", correo: "camila@gmail.com", clave: "clave1",
        rol: "CLIENTE", region: "Región de Valparaíso", comuna: "Viña del Mar", direccion: "Calle 1"
    }
};

// Estado del "servidor". apagado = true simula que el backend no responde
export const db = {};

export function reiniciarApiFalsa() {
    Object.assign(db, {
        categorias: categorias.map((categoria, i) => ({ id: i + 1, ...categoria })),
        productos: productosIniciales.map(producto => ({ ...producto })),
        usuarios: Object.values(USUARIOS).map(usuario => ({ ...usuario })),
        boletas: [],
        apagado: false
    });
    window.fetch = fetchFalso;
}

// ------------------------------------------------------------
// Tokens con la misma forma que un JWT (el payload se puede leer)
// ------------------------------------------------------------
const aBase64 = objeto => btoa(unescape(encodeURIComponent(JSON.stringify(objeto))));

export function crearToken(usuario, tipo, segundos = 1800) {
    return `cabecera.${aBase64({ sub: String(usuario.id), rol: usuario.rol, tipo, exp: Math.floor(Date.now() / 1000) + segundos })}.firma`;
}

function leerToken(token) {
    try {
        const datos = JSON.parse(atob(token.split(".")[1]));
        return datos.exp * 1000 > Date.now() ? datos : null;
    } catch {
        return null;
    }
}

const sinClave = ({ clave, ...usuario }) => usuario;

export function sesionDe(usuario) {
    return { accessToken: crearToken(usuario, "acceso"), refreshToken: crearToken(usuario, "refresh", 3600), usuario: sinClave(usuario) };
}

// ------------------------------------------------------------
// fetch falso
// ------------------------------------------------------------
async function fetchFalso(url, opciones = {}) {
    if (db.apagado) throw new TypeError("Failed to fetch");
    const token = ((opciones.headers || {}).Authorization || "").replace("Bearer ", "");
    const datos = token ? leerToken(token) : null;
    const sesion = datos && datos.tipo === "acceso" ? db.usuarios.find(u => u.id === Number(datos.sub)) || null : null;

    const [estado, cuerpo] = atender(opciones.method || "GET", url.replace(URL_API, ""), opciones.body ? JSON.parse(opciones.body) : null, sesion);
    return new Response(cuerpo === undefined ? null : JSON.stringify(cuerpo), { status: estado });
}

const error = (estado, mensaje) => [estado, { mensaje }];
const aProductoJson = producto => ({ ...producto, categoria: db.categorias.find(c => c.nombre === producto.categoria) });
const siguienteId = lista => lista.reduce((maximo, x) => Math.max(maximo, x.id), 0) + 1;

// Mismos permisos que SecurityConfig del backend
function permiso(sesion, roles) {
    if (!sesion) return error(401, "Debes iniciar sesion.");
    if (roles && !roles.includes(sesion.rol)) return [403];
    return null;
}

function atender(metodo, ruta, cuerpo, sesion) {
    const [, recurso, id] = ruta.split("/");

    // ---------- Publico ----------
    if (metodo === "POST" && ruta === "/auth/login") {
        const usuario = db.usuarios.find(u => u.correo.toLowerCase() === cuerpo.correo.toLowerCase() && u.clave === cuerpo.clave);
        if (!usuario) return error(401, "Correo o contraseña incorrectos. Revisa tus datos.");
        if (!usuario.activo) return error(403, "Tu cuenta esta desactivada. Contacta al administrador.");
        return [200, sesionDe(usuario)];
    }
    if (metodo === "POST" && ruta === "/auth/registro") return guardarUsuario(cuerpo, null, "CLIENTE");
    if (metodo === "POST" && ruta === "/auth/refresh") {
        const datos = leerToken(cuerpo.refreshToken);
        const usuario = datos && datos.tipo === "refresh" && db.usuarios.find(u => u.id === Number(datos.sub) && u.activo);
        return usuario ? [200, sesionDe(usuario)] : error(401, "Tu sesion expiro. Inicia sesion de nuevo.");
    }
    if (metodo === "GET" && recurso === "productos") {
        if (!id) return [200, db.productos.map(aProductoJson)];
        const producto = db.productos.find(p => p.id === Number(id));
        return producto ? [200, aProductoJson(producto)] : error(404, "Producto no encontrado.");
    }
    if (metodo === "GET" && recurso === "categorias") return [200, db.categorias];
    if (metodo === "GET" && recurso === "cupones") {
        const codigo = decodeURIComponent(id).trim().toUpperCase();
        return CUPONES[codigo] ? [200, { codigo, descuento: CUPONES[codigo] }] : error(404, `El cupon "${codigo}" no existe.`);
    }

    // ---------- Protegido ----------
    if (recurso === "productos") return permiso(sesion, ["ADMINISTRADOR"]) || crudProductos(metodo, id, cuerpo);
    if (recurso === "usuarios") return permiso(sesion, ["ADMINISTRADOR"]) || crudUsuarios(metodo, id, cuerpo, sesion);
    if (recurso === "boletas" && metodo === "POST") return permiso(sesion) || crearBoleta(cuerpo, sesion);
    if (recurso === "boletas") {
        const sinPermiso = permiso(sesion, ["ADMINISTRADOR", "VENDEDOR"]);
        if (sinPermiso) return sinPermiso;
        if (!id) return [200, [...db.boletas].reverse()];
        const boleta = db.boletas.find(b => b.id === Number(id));
        return boleta ? [200, boleta] : error(404, "Boleta no encontrada.");
    }
    return error(404, "Ruta no encontrada.");
}

function crudProductos(metodo, id, cuerpo) {
    const actual = id ? db.productos.find(p => p.id === Number(id)) : null;
    if (id && !actual) return error(404, "Producto no encontrado.");

    if (metodo === "DELETE") {
        db.productos = db.productos.filter(p => p !== actual);
        return [204];
    }
    if (db.productos.some(p => p !== actual && p.codigo === cuerpo.codigo)) {
        return error(409, actual ? "Ya existe otro producto con ese codigo." : "Ya existe un producto con ese codigo.");
    }
    const categoria = db.categorias.find(c => c.id === cuerpo.categoriaId);
    if (!categoria) return error(400, "La categoria no existe.");

    const { categoriaId, ...datos } = cuerpo;
    const producto = { ...datos, categoria: categoria.nombre, stockCritico: cuerpo.stockCritico ?? 0, id: actual ? actual.id : siguienteId(db.productos) };
    db.productos = actual ? db.productos.map(p => (p === actual ? producto : p)) : [...db.productos, producto];
    return [actual ? 200 : 201, aProductoJson(producto)];
}

function guardarUsuario(cuerpo, actual, rol) {
    const otros = db.usuarios.filter(u => u !== actual);
    const palabra = actual ? "otro" : "un";
    if (otros.some(u => u.run === cuerpo.run)) return error(409, `Ya existe ${palabra} usuario con ese RUN.`);
    if (otros.some(u => u.correo.toLowerCase() === cuerpo.correo.toLowerCase())) return error(409, `Ya existe ${palabra} usuario con ese correo.`);

    const usuario = {
        ...(actual || { activo: true }), ...cuerpo,
        id: actual ? actual.id : siguienteId(db.usuarios),
        clave: cuerpo.clave || actual.clave,
        rol: rol || cuerpo.rol || actual.rol,
        activo: cuerpo.activo ?? (actual ? actual.activo : true)
    };
    db.usuarios = actual ? db.usuarios.map(u => (u === actual ? usuario : u)) : [...db.usuarios, usuario];
    return [actual ? 200 : 201, sinClave(usuario)];
}

function crudUsuarios(metodo, id, cuerpo, sesion) {
    if (metodo === "GET" && !id) return [200, db.usuarios.map(sinClave)];
    if (metodo === "POST") return guardarUsuario(cuerpo, null, cuerpo.rol || "CLIENTE");

    const actual = db.usuarios.find(u => u.id === Number(id));
    if (!actual) return error(404, "Usuario no encontrado.");
    const esSuCuenta = actual.id === sesion.id;
    if (metodo === "DELETE") {
        if (esSuCuenta) return error(400, "No puedes eliminar tu propia cuenta mientras la estas usando.");
        db.usuarios = db.usuarios.filter(u => u !== actual);
        return [204];
    }
    if (esSuCuenta && ((cuerpo.rol && cuerpo.rol !== "ADMINISTRADOR") || cuerpo.activo === false)) {
        return error(400, "No puedes quitarte el rol de administrador ni desactivar tu propia cuenta.");
    }
    return guardarUsuario(cuerpo, actual, null);
}

function crearBoleta({ items, cupon }, sesion) {
    const descuentoCupon = cupon ? CUPONES[cupon.toUpperCase()] : 0;
    if (cupon && !descuentoCupon) return error(404, `El cupon "${cupon}" no existe.`);

    const detalles = [];
    for (const item of items) {
        const producto = db.productos.find(p => p.id === item.productoId);
        if (!producto) return error(404, `El producto ${item.productoId} ya no existe.`);
        if (item.cantidad > producto.stock) return error(409, `Solo quedan ${producto.stock} unidades de ${producto.nombre}.`);
        detalles.push({ id: detalles.length + 1, producto, cantidad: item.cantidad, precioUnitario: producto.precio, subtotal: producto.precio * item.cantidad });
    }
    detalles.forEach(detalle => { detalle.producto.stock -= detalle.cantidad; detalle.producto = aProductoJson(detalle.producto); });

    const subtotal = detalles.reduce((suma, d) => suma + d.subtotal, 0);
    const descuento = Math.round(subtotal * descuentoCupon / 100);
    const boleta = {
        id: siguienteId(db.boletas), usuario: sinClave(sesion), fecha: "2026-11-27T18:30:00",
        subtotal, descuento, total: subtotal - descuento, cupon: cupon ? cupon.toUpperCase() : null, detalles
    };
    db.boletas.push(boleta);
    return [201, boleta];
}
