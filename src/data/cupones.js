// ============================================================
// HikeShop - Cupones de descuento disponibles en la tienda
// ============================================================

export const CUPONES = [
    { codigo: "MALADA33", descuento: 33 },
    { codigo: "BLACKFRIDAY", descuento: 50 },
    { codigo: "XMAS2026", descuento: 44 }
];

// Busca un cupon sin importar mayusculas ni espacios
export function buscarCupon(codigo) {
    const limpio = (codigo || "").trim().toUpperCase();
    return CUPONES.find(cupon => cupon.codigo === limpio) || null;
}
