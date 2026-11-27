// ============================================================
// HikeShop - Contexto de productos (CRUD del catalogo)
// La primera vez se usa el catalogo inicial; desde ahi el administrador
// crea, edita y elimina productos y todo queda en localStorage.
// ============================================================

import { createContext, useContext, useEffect, useState } from "react";
import { productosIniciales } from "../data/productos";
import { CLAVES, guardar, leer } from "../utils/storage";

const ProductosContext = createContext(null);

function cargarProductos() {
    const guardados = leer(CLAVES.productos, null);
    return Array.isArray(guardados) && guardados.length > 0 ? guardados : productosIniciales;
}

// Convierte lo que viene del formulario a un producto con tipos correctos
function normalizarProducto(datos) {
    return {
        codigo: String(datos.codigo).trim().toUpperCase(),
        nombre: String(datos.nombre).trim(),
        categoria: datos.categoria,
        tipo: String(datos.tipo || "").trim(),
        descripcion: String(datos.descripcion || "").trim(),
        precio: Number(datos.precio),
        stock: Number(datos.stock),
        stockCritico: datos.stockCritico === "" || datos.stockCritico === undefined ? 0 : Number(datos.stockCritico),
        imagen: String(datos.imagen || "").trim()
    };
}

export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState(cargarProductos);

    useEffect(() => {
        guardar(CLAVES.productos, productos);
    }, [productos]);

    function obtenerProducto(id) {
        return productos.find(producto => producto.id === Number(id)) || null;
    }

    function codigoRepetido(codigo, idPropio = null) {
        return productos.some(p => p.id !== idPropio && p.codigo.toUpperCase() === codigo);
    }

    // ---------- CREATE ----------
    function crearProducto(datos) {
        const producto = normalizarProducto(datos);
        if (codigoRepetido(producto.codigo)) return { ok: false, mensaje: "Ya existe un producto con ese codigo." };

        // El id nuevo es el mayor id + 1, asi nunca se repite aunque se borren productos
        const id = productos.reduce((maximo, p) => Math.max(maximo, p.id), 0) + 1;
        const nuevo = { id, ...producto };
        setProductos(lista => [...lista, nuevo]);
        return { ok: true, mensaje: "Producto guardado correctamente.", producto: nuevo };
    }

    // ---------- UPDATE ----------
    function editarProducto(id, datos) {
        const actual = obtenerProducto(id);
        if (!actual) return { ok: false, mensaje: "El producto no existe." };

        const producto = normalizarProducto(datos);
        if (codigoRepetido(producto.codigo, actual.id)) return { ok: false, mensaje: "Ya existe otro producto con ese codigo." };

        const editado = { ...actual, ...producto };
        setProductos(lista => lista.map(p => p.id === actual.id ? editado : p));
        return { ok: true, mensaje: `Producto "${editado.nombre}" actualizado correctamente.`, producto: editado };
    }

    // ---------- DELETE ----------
    function eliminarProducto(id) {
        if (!obtenerProducto(id)) return { ok: false, mensaje: "El producto no existe." };
        setProductos(lista => lista.filter(p => p.id !== Number(id)));
        return { ok: true, mensaje: "Producto eliminado." };
    }

    // Al pagar se descuentan del stock las unidades compradas
    function descontarStock(items) {
        setProductos(lista => lista.map(producto => {
            const comprado = items.find(item => item.id === producto.id);
            return comprado ? { ...producto, stock: Math.max(0, producto.stock - comprado.cantidad) } : producto;
        }));
    }

    const valor = {
        productos,
        obtenerProducto,
        crearProducto,
        editarProducto,
        eliminarProducto,
        descontarStock
    };

    return <ProductosContext.Provider value={valor}>{children}</ProductosContext.Provider>;
}

export function useProductos() {
    const contexto = useContext(ProductosContext);
    if (!contexto) throw new Error("useProductos debe usarse dentro de <ProductosProvider>");
    return contexto;
}
