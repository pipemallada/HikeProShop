// ============================================================
// HikeShop - Acceso a localStorage
// Lo que debe sobrevivir a una recarga en este navegador (sesion,
// carrito y cupon) se guarda con estas funciones. Los productos, usuarios
// y boletas viven en el backend.
// Si localStorage falla (modo privado, datos corruptos) se usa el valor
// por defecto y la tienda sigue funcionando.
// ============================================================

export const CLAVES = {
    sesion: "SESION_HIKESHOP",
    carrito: "CARRITO_HIKESHOP",
    cupon: "CUPON_HIKESHOP",
    mensajes: "MENSAJES_HIKESHOP"
};

export function leer(clave, valorPorDefecto = null) {
    try {
        const texto = window.localStorage.getItem(clave);
        return texto === null ? valorPorDefecto : JSON.parse(texto);
    } catch {
        return valorPorDefecto;
    }
}

export function guardar(clave, valor) {
    try {
        window.localStorage.setItem(clave, JSON.stringify(valor));
        return true;
    } catch {
        return false;
    }
}

export function borrar(clave) {
    try {
        window.localStorage.removeItem(clave);
    } catch {
        // Si no se puede borrar no hay nada mas que hacer
    }
}
