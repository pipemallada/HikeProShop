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
