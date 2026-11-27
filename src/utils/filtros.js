// ============================================================
// HikeShop - Filtros y orden del catalogo
// ============================================================

import { normalizar } from "./formato";

// Rangos del filtro de precio ("minimo-maximo")
export const rangosPrecio = [
    { valor: "0-29999", texto: "Menos de $30.000" },
    { valor: "30000-79999", texto: "$30.000 a $80.000" },
    { valor: "80000-149999", texto: "$80.000 a $150.000" },
    { valor: "150000-299999", texto: "$150.000 a $300.000" },
    { valor: "300000-99999999", texto: "Mas de $300.000" }
];

export const FILTROS_INICIALES = { texto: "", tipo: "todos", precio: "todos", orden: "default" };

// Productos de una categoria ("todos" devuelve el catalogo completo)
export function productosDeCategoria(productos, categoria = "todos") {
    if (normalizar(categoria) === "todos") return productos;
    return productos.filter(producto => normalizar(producto.categoria) === normalizar(categoria));
}

// Tipos de producto que existen en la lista, ordenados alfabeticamente
export function obtenerTipos(productos) {
    return [...new Set(productos.map(producto => producto.tipo))].sort((a, b) => a.localeCompare(b));
}

// ------------------------------------------------------------
// Aplica busqueda, tipo, rango de precio y orden
// ------------------------------------------------------------
export function filtrarProductos(productos, filtros = FILTROS_INICIALES) {
    let lista = [...productos];

    if (filtros.tipo && filtros.tipo !== "todos") {
        lista = lista.filter(producto => producto.tipo === filtros.tipo);
    }

    const texto = normalizar(filtros.texto);
    if (texto !== "") {
        lista = lista.filter(producto => normalizar(producto.nombre).includes(texto));
    }

    if (filtros.precio && filtros.precio !== "todos") {
        const [minimo, maximo] = filtros.precio.split("-").map(Number);
        lista = lista.filter(producto => producto.precio >= minimo && producto.precio <= maximo);
    }

    if (filtros.orden === "az") lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
    else if (filtros.orden === "za") lista.sort((a, b) => b.nombre.localeCompare(a.nombre));
    else if (filtros.orden === "menor") lista.sort((a, b) => a.precio - b.precio);
    else if (filtros.orden === "mayor") lista.sort((a, b) => b.precio - a.precio);

    return lista;
}
