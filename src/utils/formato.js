// ============================================================
// HikeShop - Utilidades de formato
// ============================================================

// Precio en pesos chilenos. Precio 0 se considera un producto gratis
export function formatearPrecio(precio) {
    const numero = Number(precio) || 0;
    if (numero === 0) return "FREE";
    return "$" + numero.toLocaleString("es-CL");
}

// Las rutas locales (img/foto.jpg) se dejan absolutas para que funcionen
// en cualquier pagina, por ejemplo en /producto/5
export function rutaImagen(src) {
    const texto = String(src || "").trim();
    if (texto === "") return "";
    if (/^(https?:)?\/\//i.test(texto) || texto.startsWith("/") || texto.startsWith("data:")) return texto;
    return "/" + texto.replace(/^\.\//, "");
}

// "Calzado" -> "calzado"  (para comparar categorias sin importar mayusculas)
export function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .trim();
}

// "2026-11-27T18:30:00" -> "27-11-2026, 18:30"
export function formatearFecha(fecha) {
    return new Date(fecha).toLocaleString("es-CL", {
        day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    });
}
