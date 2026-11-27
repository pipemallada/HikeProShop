// ============================================================
// HikeShop - Calculos del carrito de compras
// Funciones puras: reciben la lista actual y devuelven una nueva
// (nunca modifican la original), como pide el estado de React.
// En el carrito solo se guarda { id, cantidad }; los datos del producto
// (nombre, precio, imagen) se toman siempre del catalogo actual.
// ============================================================

// ------------------------------------------------------------
// Agrega unidades de un producto respetando el stock disponible
// ------------------------------------------------------------
export function agregarItem(items, producto, cantidad = 1) {
    if (!producto) return { items, ok: false, mensaje: "El producto no existe." };
    if (producto.stock <= 0) return { items, ok: false, mensaje: "Producto agotado." };

    const existente = items.find(item => item.id === producto.id);
    const enCarrito = existente ? existente.cantidad : 0;

    if (enCarrito + cantidad > producto.stock) {
        return { items, ok: false, mensaje: `Solo hay ${producto.stock} unidades disponibles.` };
    }

    const nuevos = existente
        ? items.map(item => item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item)
        : [...items, { id: producto.id, cantidad }];

    return { items: nuevos, ok: true, mensaje: `${producto.nombre} agregado al carrito.` };
}

// ------------------------------------------------------------
// Suma o resta unidades; si llega a 0 el producto sale del carrito
// ------------------------------------------------------------
export function cambiarCantidadItem(items, id, cambio, stockMaximo = Infinity) {
    return items
        .map(item => {
            if (item.id !== id) return item;
            const cantidad = Math.min(item.cantidad + cambio, stockMaximo);
            return { ...item, cantidad };
        })
        .filter(item => item.cantidad > 0);
}

export function quitarItem(items, id) {
    return items.filter(item => item.id !== id);
}

// ------------------------------------------------------------
// Junta cada item con los datos del producto. Si un producto ya no
// existe en el catalogo (el admin lo elimino) se deja fuera
// ------------------------------------------------------------
export function armarLineas(items, productos) {
    return items
        .map(item => {
            const producto = productos.find(p => p.id === item.id);
            if (!producto) return null;
            return { ...producto, cantidad: item.cantidad, subtotal: producto.precio * item.cantidad };
        })
        .filter(Boolean);
}

// ------------------------------------------------------------
// Subtotal, descuento por cupon y total a pagar
// ------------------------------------------------------------
export function calcularTotales(lineas, cupon) {
    const subtotal = lineas.reduce((acc, linea) => acc + linea.subtotal, 0);
    const cantidad = lineas.reduce((acc, linea) => acc + linea.cantidad, 0);
    const descuento = cupon && subtotal > 0 ? Math.round(subtotal * cupon.descuento / 100) : 0;

    return { subtotal, descuento, total: subtotal - descuento, cantidad };
}
