// ============================================================
// HikeShop - Contexto del carrito de compras
// Guarda los productos elegidos y el cupon aplicado en localStorage.
// Necesita estar dentro de <ProductosProvider> para conocer precios y stock.
// Al pagar, la compra se registra en el backend como una boleta.
// ============================================================

import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../services/api";
import { CLAVES, borrar, guardar, leer } from "../utils/storage";
import { agregarItem, armarLineas, calcularTotales, cambiarCantidadItem, quitarItem } from "../utils/carrito";
import { useProductos } from "./ProductosContext";

const CarritoContext = createContext(null);

// Se aceptan carritos antiguos que guardaban el producto completo
function cargarItems() {
    const guardados = leer(CLAVES.carrito, []);
    if (!Array.isArray(guardados)) return [];
    return guardados
        .filter(item => item && item.id !== undefined && item.cantidad > 0)
        .map(item => ({ id: Number(item.id), cantidad: Number(item.cantidad) }));
}

export function CarritoProvider({ children }) {
    const { productos, recargar } = useProductos();
    const [items, setItems] = useState(cargarItems);
    const [cupon, setCupon] = useState(() => leer(CLAVES.cupon, null));

    useEffect(() => {
        guardar(CLAVES.carrito, items);
    }, [items]);

    useEffect(() => {
        if (cupon) guardar(CLAVES.cupon, cupon);
        else borrar(CLAVES.cupon);
    }, [cupon]);

    const lineas = armarLineas(items, productos);
    const totales = calcularTotales(lineas, cupon);

    function agregar(producto, cantidad = 1) {
        const resultado = agregarItem(items, producto, cantidad);
        if (resultado.ok) setItems(resultado.items);
        return { ok: resultado.ok, mensaje: resultado.mensaje };
    }

    function cambiarCantidad(id, cambio) {
        const producto = productos.find(p => p.id === id);
        setItems(actuales => cambiarCantidadItem(actuales, id, cambio, producto ? producto.stock : Infinity));
    }

    function quitar(id) {
        setItems(actuales => quitarItem(actuales, id));
    }

    function vaciar() {
        setItems([]);
        setCupon(null);
    }

    // El backend dice si el cupon existe y cuanto descuenta
    async function aplicarCupon(codigo) {
        const limpio = String(codigo || "").trim().toUpperCase();
        if (limpio === "") return { ok: false, mensaje: "Escribe un codigo de descuento." };
        if (lineas.length === 0) return { ok: false, mensaje: "Agrega productos antes de usar un cupon." };

        try {
            const encontrado = await api.buscarCupon(limpio);
            setCupon(encontrado);
            return { ok: true, mensaje: `Cupon ${encontrado.codigo} aplicado: ${encontrado.descuento}% de descuento.` };
        } catch (error) {
            setCupon(null);
            return { ok: false, mensaje: error.message };
        }
    }

    function quitarCupon() {
        setCupon(null);
    }

    // Registra la compra en el backend: alli se valida el stock, se calcula el
    // total con el cupon y se descuenta el stock. Luego se recargan los productos
    async function finalizarCompra() {
        if (lineas.length === 0) return { ok: false, mensaje: "Tu carrito está vacío, agrega productos antes de pagar." };
        try {
            const boleta = await api.crearBoleta({
                items: lineas.map(linea => ({ productoId: linea.id, cantidad: linea.cantidad })),
                cupon: cupon ? cupon.codigo : null
            });
            vaciar();
            recargar();
            return { ok: true, total: boleta.total, boleta };
        } catch (error) {
            return { ok: false, mensaje: error.message };
        }
    }

    const valor = {
        items,
        lineas,
        cupon,
        totales,
        cantidadTotal: totales.cantidad,
        agregar,
        cambiarCantidad,
        quitar,
        vaciar,
        aplicarCupon,
        quitarCupon,
        finalizarCompra
    };

    return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>;
}

export function useCarrito() {
    const contexto = useContext(CarritoContext);
    if (!contexto) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
    return contexto;
}
