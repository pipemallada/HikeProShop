// ============================================================
// HikeShop - Reglas de validacion de formularios
// Reglas de negocio pedidas por el cliente:
//   - Correos: solo @duoc.cl, @profesor.duoc.cl y @gmail.com
//   - Contraseña: entre 4 y 10 caracteres
//   - RUN: sin puntos ni guion, entre 7 y 9 caracteres
// Son funciones puras (no tocan el DOM): reciben un valor y devuelven
// { valido, mensaje }. Asi se pueden reutilizar en cualquier formulario
// de React y probar facilmente con Jasmine.
// ============================================================

export const CORREOS_PERMITIDOS = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];

const correcto = (mensaje = "") => ({ valido: true, mensaje });
const incorrecto = mensaje => ({ valido: false, mensaje });

// ------------------------------------------------------------
// Revisa que el correo termine en un dominio permitido
// ------------------------------------------------------------
export function correoEsValido(correo) {
    const texto = String(correo || "").toLowerCase().trim();
    return CORREOS_PERMITIDOS.some(dominio => texto.endsWith(dominio) && texto.length > dominio.length);
}

// ------------------------------------------------------------
// Valida un RUN chileno con el digito verificador (modulo 11)
// Se escribe sin puntos ni guion. Ejemplo: 21456789K
// ------------------------------------------------------------
export function runEsValido(run) {
    const runLimpio = String(run || "").toUpperCase().trim();

    if (runLimpio.length < 7 || runLimpio.length > 9) return false;

    const cuerpo = runLimpio.slice(0, -1);
    const digito = runLimpio.slice(-1);

    // El cuerpo tiene que ser solo numeros
    if (!/^\d+$/.test(cuerpo)) return false;

    let suma = 0;
    let multiplo = 2;

    // Se recorre el cuerpo de derecha a izquierda multiplicando por 2,3,4,5,6,7
    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += Number(cuerpo.charAt(i)) * multiplo;
        multiplo = multiplo === 7 ? 2 : multiplo + 1;
    }

    const resto = 11 - (suma % 11);
    let digitoEsperado = String(resto);
    if (resto === 11) digitoEsperado = "0";
    if (resto === 10) digitoEsperado = "K";

    return digito === digitoEsperado;
}

// ------------------------------------------------------------
// La imagen de un producto se ingresa como URL (https://...) o como
// una ruta de una imagen dentro de la carpeta public (img/foto.jpg)
// ------------------------------------------------------------
export function urlImagenEsValida(valor) {
    const texto = String(valor || "").trim();
    if (texto === "") return false;

    if (/^https?:\/\//i.test(texto)) {
        try {
            const url = new URL(texto);
            return url.hostname.includes(".") || url.hostname === "localhost";
        } catch {
            return false;
        }
    }

    return /^\/?[\w\-./]+\.(png|jpe?g|webp|gif|svg|avif)$/i.test(texto);
}

// ------------------------------------------------------------
// Valida UN campo segun su tipo. Devuelve { valido, mensaje }
// ------------------------------------------------------------
export function validarCampo(tipo, valor, opciones = {}) {
    const texto = valor === undefined || valor === null ? "" : String(valor).trim();

    switch (tipo) {
        case "correo": {
            if (texto === "") return opciones.opcional ? correcto() : incorrecto("El correo es obligatorio.");
            if (texto.length > 100) return incorrecto("El correo no puede superar los 100 caracteres.");
            if (!correoEsValido(texto)) return incorrecto("Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com");
            return correcto("Correo valido.");
        }

        case "clave": {
            // Al editar un usuario la contraseña es opcional: vacia = se mantiene la actual
            if (texto === "") return opciones.opcional ? correcto("Se mantiene la contraseña actual.") : incorrecto("La contraseña es obligatoria.");
            if (texto.length < 4 || texto.length > 10) return incorrecto("La contraseña debe tener entre 4 y 10 caracteres.");
            return correcto("Contraseña valida.");
        }

        case "clave2": {
            if (texto === "") return incorrecto("Repite la contraseña.");
            if (texto !== String(opciones.original || "").trim()) return incorrecto("Las contraseñas no coinciden.");
            return correcto("Las contraseñas coinciden.");
        }

        case "run": {
            if (texto === "") return incorrecto("El RUN es obligatorio.");
            if (texto.includes(".") || texto.includes("-")) return incorrecto("Escribe el RUN sin puntos ni guion. Ejemplo: 21456789K");
            if (texto.length < 7 || texto.length > 9) return incorrecto("El RUN debe tener entre 7 y 9 caracteres.");
            if (!runEsValido(texto)) return incorrecto("El RUN no es valido, revisa el digito verificador.");
            return correcto("RUN valido.");
        }

        case "nombre": {
            // En contacto y en productos el maximo es 100, en usuarios es 50
            const maximo = opciones.max || 50;
            if (texto === "") return incorrecto("El nombre es obligatorio.");
            if (texto.length > maximo) return incorrecto(`El nombre no puede superar los ${maximo} caracteres.`);
            return correcto();
        }

        case "apellidos": {
            if (texto === "") return incorrecto("Los apellidos son obligatorios.");
            if (texto.length > 100) return incorrecto("Los apellidos no pueden superar los 100 caracteres.");
            return correcto();
        }

        case "direccion": {
            if (texto === "") return incorrecto("La direccion es obligatoria.");
            if (texto.length > 300) return incorrecto("La direccion no puede superar los 300 caracteres.");
            return correcto();
        }

        // Selects obligatorios: region, comuna, tipo de usuario y categoria
        case "seleccion": {
            if (texto === "") return incorrecto(opciones.mensaje || "Selecciona una opcion.");
            return correcto();
        }

        case "comentario": {
            if (texto === "") return incorrecto("El comentario es obligatorio.");
            if (texto.length > 500) return incorrecto("El comentario no puede superar los 500 caracteres.");
            return correcto(`Te quedan ${500 - texto.length} caracteres.`);
        }

        case "codigo": {
            if (texto === "") return incorrecto("El codigo es obligatorio.");
            if (texto.length < 3) return incorrecto("El codigo debe tener al menos 3 caracteres.");
            return correcto();
        }

        case "tipoProducto": {
            if (texto === "") return incorrecto("El tipo de producto es obligatorio.");
            if (texto.length > 50) return incorrecto("El tipo no puede superar los 50 caracteres.");
            return correcto();
        }

        // Descripcion del producto: opcional, maximo 500
        case "descripcion": {
            if (texto.length > 500) return incorrecto("La descripcion no puede superar los 500 caracteres.");
            if (texto !== "") return correcto(`Te quedan ${500 - texto.length} caracteres.`);
            return correcto();
        }

        case "precio": {
            if (texto === "") return incorrecto("El precio es obligatorio.");
            if (isNaN(Number(texto))) return incorrecto("El precio debe ser un numero.");
            if (Number(texto) < 0) return incorrecto("El precio no puede ser negativo.");
            if (Number(texto) === 0) return correcto("Precio 0: el producto se marcara como FREE.");
            return correcto();
        }

        // Stock obligatorio y stock critico opcional: ambos enteros >= 0
        case "stock":
        case "stockCritico": {
            const nombre = tipo === "stock" ? "El stock" : "El stock critico";
            if (texto === "") return tipo === "stock" ? incorrecto("El stock es obligatorio.") : correcto();
            if (isNaN(Number(texto))) return incorrecto(`${nombre} debe ser un numero.`);
            if (Number(texto) < 0) return incorrecto(`${nombre} no puede ser negativo.`);
            if (!Number.isInteger(Number(texto))) return incorrecto(`${nombre} debe ser un numero entero.`);
            return correcto();
        }

        // Imagen del producto (opcional): URL o ruta de una imagen
        case "imagen": {
            if (texto === "") return correcto("Sin imagen: se mostrara un icono en su lugar.");
            if (texto.length > 500) return incorrecto("La URL no puede superar los 500 caracteres.");
            if (!urlImagenEsValida(texto)) {
                return incorrecto("Ingresa una URL que empiece con http:// o https:// (o una ruta como img/foto.jpg).");
            }
            return correcto("URL valida.");
        }

        default:
            return correcto();
    }
}

// ------------------------------------------------------------
// Valida todos los campos de un formulario.
// reglas: { campo: { tipo, opciones } }, donde opciones puede ser un
// objeto o una funcion que recibe todos los valores (para clave2)
// ------------------------------------------------------------
export function validarFormulario(reglas, valores) {
    const resultados = {};
    let valido = true;

    Object.entries(reglas).forEach(([campo, regla]) => {
        const opciones = typeof regla.opciones === "function" ? regla.opciones(valores) : (regla.opciones || {});
        const resultado = validarCampo(regla.tipo, valores[campo], opciones);
        resultados[campo] = resultado;
        if (!resultado.valido) valido = false;
    });

    return { valido, resultados };
}
