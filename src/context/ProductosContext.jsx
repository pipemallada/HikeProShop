// ============================================================
// HikeShop - Contexto de productos y categorias
// Todo viene del backend: al abrir la tienda se piden productos y
// categorias, y el CRUD del administrador se envia a la API.
// ============================================================

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../services/api";

const ProductosContext = createContext(null);

// La API entrega la categoria como objeto; la interfaz trabaja con su nombre
const aProducto = datos => ({ ...datos, categoria: datos.categoria.nombre, categoriaId: datos.categoria.id });

export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const recargar = useCallback(async () => {
        setError(null);
        try {
            const [listaProductos, listaCategorias] = await Promise.all([api.listarProductos(), api.listarCategorias()]);
            setProductos(listaProductos.map(aProducto));
            setCategorias(listaCategorias);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        recargar();
    }, [recargar]);

    function obtenerProducto(id) {
        return productos.find(producto => producto.id === Number(id)) || null;
    }

    // Valores del formulario (texto) -> cuerpo que espera la API
    function aProductoApi(valores) {
        const categoria = categorias.find(c => c.nombre === valores.categoria);
        return {
            codigo: String(valores.codigo).trim().toUpperCase(),
            nombre: valores.nombre,
            categoriaId: categoria ? categoria.id : null,
            tipo: valores.tipo,
            descripcion: valores.descripcion || "",
            precio: Number(valores.precio),
            stock: Number(valores.stock),
            stockCritico: valores.stockCritico === "" || valores.stockCritico === undefined ? null : Number(valores.stockCritico),
            imagen: valores.imagen || ""
        };
    }

    // ---------- CREATE ----------
    async function crearProducto(valores) {
        const respuesta = await api.resultado(api.crearProducto(aProductoApi(valores)), "Producto guardado correctamente.");
        if (respuesta.ok) setProductos(lista => [...lista, aProducto(respuesta.datos)]);
        return respuesta;
    }

    // ---------- UPDATE ----------
    async function editarProducto(id, valores) {
        const respuesta = await api.resultado(api.editarProducto(id, aProductoApi(valores)),
            editado => `Producto "${editado.nombre}" actualizado correctamente.`);
        if (respuesta.ok) setProductos(lista => lista.map(p => (p.id === Number(id) ? aProducto(respuesta.datos) : p)));
        return respuesta;
    }

    // ---------- DELETE ----------
    async function eliminarProducto(id) {
        const respuesta = await api.resultado(api.eliminarProducto(id), "Producto eliminado.");
        if (respuesta.ok) setProductos(lista => lista.filter(p => p.id !== Number(id)));
        return respuesta;
    }

    const valor = {
        productos,
        categorias,
        cargando,
        error,
        recargar,
        obtenerProducto,
        crearProducto,
        editarProducto,
        eliminarProducto
    };

    return <ProductosContext.Provider value={valor}>{children}</ProductosContext.Provider>;
}

export function useProductos() {
    const contexto = useContext(ProductosContext);
    if (!contexto) throw new Error("useProductos debe usarse dentro de <ProductosProvider>");
    return contexto;
}
