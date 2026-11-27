// ============================================================
// HikeShop - Capa de servicios: el unico archivo que habla con el backend.
// Los componentes y contextos llaman a estas funciones; nunca usan fetch
// directamente. La URL base viene de la variable de entorno VITE_API_URL.
//
// Sesion: el login entrega un accessToken (30 min) y un refreshToken (7 dias)
// que se guardan en localStorage para que la sesion siga al recargar.
// Si el backend responde 401 (token vencido), se pide uno nuevo con el
// refreshToken y se repite la peticion sin que el usuario lo note.
// ============================================================

import { CLAVES, borrar, guardar, leer } from "../utils/storage";

export const API_URL = import.meta.env.VITE_API_URL;

const MENSAJES = {
    401: "Debes iniciar sesion para continuar.",
    403: "Tu cuenta no tiene permisos para esta accion.",
    404: "No se encontro lo que buscas.",
    500: "El servidor tuvo un problema. Intenta mas tarde."
};

export class ErrorApi extends Error {
    constructor(estado, mensaje) {
        super(mensaje);
        this.estado = estado;
    }
}

// ------------------------------------------------------------
// Sesion guardada en el navegador
// ------------------------------------------------------------
let avisarCambioSesion = () => {};

// AuthContext se suscribe para enterarse cuando la sesion se renueva o expira
export function escucharSesion(funcion) {
    avisarCambioSesion = funcion;
}

// Lee la fecha de expiracion que viene dentro del token (sin verificar la
// firma: eso lo hace el backend en cada peticion)
export function tokenVencido(token) {
    try {
        const datos = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return datos.exp * 1000 <= Date.now();
    } catch {
        return true;
    }
}

// Al abrir la pagina: si el refreshToken ya vencio, la sesion no sirve
export function leerSesion() {
    const sesion = leer(CLAVES.sesion, null);
    if (sesion && sesion.refreshToken && !tokenVencido(sesion.refreshToken)) return sesion;
    borrar(CLAVES.sesion);
    return null;
}

export function guardarSesion(sesion) {
    if (sesion) guardar(CLAVES.sesion, sesion);
    else borrar(CLAVES.sesion);
    avisarCambioSesion(sesion);
}

// ------------------------------------------------------------
// Peticiones HTTP
// ------------------------------------------------------------
async function enviar(ruta, { metodo = "GET", cuerpo, token } = {}) {
    if (!API_URL) throw new ErrorApi(0, "Falta configurar VITE_API_URL en el archivo .env del frontend.");

    const headers = {};
    if (cuerpo !== undefined) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(API_URL + ruta, {
            method: metodo,
            headers,
            body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
        });
    } catch {
        throw new ErrorApi(0, "No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.");
    }

    const texto = await respuesta.text();
    let datos = null;
    try {
        datos = texto ? JSON.parse(texto) : null;
    } catch {
        datos = null;
    }
    if (!respuesta.ok) {
        throw new ErrorApi(respuesta.status, (datos && datos.mensaje) || MENSAJES[respuesta.status] || "Ocurrio un error inesperado.");
    }
    return datos;
}

async function renovarSesion(refreshToken) {
    try {
        const nueva = await enviar("/auth/refresh", { metodo: "POST", cuerpo: { refreshToken } });
        guardarSesion(nueva);
        return nueva;
    } catch {
        guardarSesion(null);
        throw new ErrorApi(401, "Tu sesion expiro. Inicia sesion de nuevo.");
    }
}

export async function peticion(ruta, opciones = {}) {
    const sesion = leer(CLAVES.sesion, null);
    try {
        return await enviar(ruta, { ...opciones, token: sesion && sesion.accessToken });
    } catch (error) {
        if (error.estado !== 401 || !sesion || ruta.startsWith("/auth")) throw error;
        const nueva = await renovarSesion(sesion.refreshToken);
        return enviar(ruta, { ...opciones, token: nueva.accessToken });
    }
}

// Convierte una llamada en { ok, mensaje, datos } para mostrarla en un formulario
export async function resultado(promesa, mensajeOk) {
    try {
        const datos = await promesa;
        return { ok: true, mensaje: typeof mensajeOk === "function" ? mensajeOk(datos) : mensajeOk, datos };
    } catch (error) {
        return { ok: false, mensaje: error.message };
    }
}

// ------------------------------------------------------------
// Endpoints de la API
// ------------------------------------------------------------
const post = (ruta, cuerpo) => peticion(ruta, { metodo: "POST", cuerpo });
const put = (ruta, cuerpo) => peticion(ruta, { metodo: "PUT", cuerpo });
const eliminar = ruta => peticion(ruta, { metodo: "DELETE" });

// Autenticacion
export const iniciarSesion = (correo, clave) => post("/auth/login", { correo, clave });
export const registrarCliente = datos => post("/auth/registro", datos);

// Productos y categorias
export const listarProductos = () => peticion("/productos");
export const listarCategorias = () => peticion("/categorias");
export const crearProducto = datos => post("/productos", datos);
export const editarProducto = (id, datos) => put(`/productos/${id}`, datos);
export const eliminarProducto = id => eliminar(`/productos/${id}`);

// Usuarios (solo administrador)
export const listarUsuarios = () => peticion("/usuarios");
export const crearUsuario = datos => post("/usuarios", datos);
export const editarUsuario = (id, datos) => put(`/usuarios/${id}`, datos);
export const eliminarUsuario = id => eliminar(`/usuarios/${id}`);

// Boletas y cupones
export const crearBoleta = pedido => post("/boletas", pedido);
export const listarBoletas = () => peticion("/boletas");
export const obtenerBoleta = id => peticion(`/boletas/${id}`);
export const buscarCupon = codigo => peticion(`/cupones/${encodeURIComponent(codigo)}`);
