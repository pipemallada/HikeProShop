import { agregarItem, armarLineas, calcularTotales, cambiarCantidadItem, quitarItem } from "../../src/utils/carrito";

const CARPA = { id: 1, nombre: "Carpa", precio: 100000, stock: 3 };
const TERMO = { id: 2, nombre: "Termo", precio: 25000, stock: 10 };
const AGOTADO = { id: 3, nombre: "Cocinilla", precio: 50000, stock: 0 };

describe("Logica del carrito", () => {

    it("agrega un producto nuevo y suma unidades si ya estaba", () => {
        const primero = agregarItem([], CARPA);
        expect(primero.ok).toBeTrue();
        expect(primero.items).toEqual([{ id: 1, cantidad: 1 }]);

        const segundo = agregarItem(primero.items, CARPA, 2);
        expect(segundo.items).toEqual([{ id: 1, cantidad: 3 }]);
        expect(segundo.mensaje).toContain("Carpa agregado");
    });

    it("no supera el stock, no agrega agotados y no modifica la lista original", () => {
        const items = [{ id: 1, cantidad: 3 }];
        const resultado = agregarItem(items, CARPA);
        expect(resultado.ok).toBeFalse();
        expect(resultado.mensaje).toBe("Solo hay 3 unidades disponibles.");
        expect(resultado.items).toBe(items);

        expect(agregarItem([], AGOTADO).mensaje).toBe("Producto agotado.");
        expect(agregarItem([], null).ok).toBeFalse();
    });

    it("cambia cantidades, respeta el stock maximo y saca el producto al llegar a 0", () => {
        const items = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }];
        expect(cambiarCantidadItem(items, 1, 5, 3)).toEqual([{ id: 1, cantidad: 3 }, { id: 2, cantidad: 1 }]);
        expect(cambiarCantidadItem(items, 2, -1)).toEqual([{ id: 1, cantidad: 2 }]);
        expect(quitarItem(items, 1)).toEqual([{ id: 2, cantidad: 1 }]);
    });

    it("arma las lineas con los datos del catalogo y omite productos eliminados", () => {
        const lineas = armarLineas([{ id: 1, cantidad: 2 }, { id: 99, cantidad: 1 }], [CARPA, TERMO]);
        expect(lineas.length).toBe(1);
        expect(lineas[0].nombre).toBe("Carpa");
        expect(lineas[0].subtotal).toBe(200000);
    });

    it("calcula subtotal, descuento del cupon y total", () => {
        const lineas = armarLineas([{ id: 1, cantidad: 1 }, { id: 2, cantidad: 2 }], [CARPA, TERMO]);

        expect(calcularTotales(lineas, null)).toEqual({ subtotal: 150000, descuento: 0, total: 150000, cantidad: 3 });
        expect(calcularTotales(lineas, { codigo: "MALADA33", descuento: 33 }))
            .toEqual({ subtotal: 150000, descuento: 49500, total: 100500, cantidad: 3 });
        expect(calcularTotales([], { codigo: "BLACKFRIDAY", descuento: 50 }).total).toBe(0);
    });
});
