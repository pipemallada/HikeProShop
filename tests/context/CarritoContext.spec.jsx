import { act, renderHook } from "@testing-library/react";
import { ProductosProvider, useProductos } from "../../src/context/ProductosContext";
import { CarritoProvider, useCarrito } from "../../src/context/CarritoContext";
import { CLAVES } from "../../src/utils/storage";
import { CLIENTE, db, leerStorage, limpiarStorage, prepararStorage, esperarQue } from "../helpers";

const Proveedores = ({ children }) => (
    <ProductosProvider><CarritoProvider>{children}</CarritoProvider></ProductosProvider>
);

// Se expone el carrito y los productos juntos para revisar el stock
async function usarCarrito() {
    const hook = renderHook(() => ({ carrito: useCarrito(), tienda: useProductos() }), { wrapper: Proveedores });
    await esperarQue(() => hook.result.current.tienda.cargando === false);
    return hook;
}

describe("CarritoContext", () => {

    beforeEach(limpiarStorage);

    it("agrega productos, cuenta unidades y lo guarda en localStorage", async () => {
        const { result } = await usarCarrito();
        const carpa = result.current.tienda.obtenerProducto(16);

        act(() => { result.current.carrito.agregar(carpa); });
        act(() => { result.current.carrito.agregar(carpa); });

        expect(result.current.carrito.cantidadTotal).toBe(2);
        expect(result.current.carrito.totales.subtotal).toBe(2 * 449990);
        expect(leerStorage(CLAVES.carrito)).toEqual([{ id: 16, cantidad: 2 }]);
    });

    it("no deja agregar mas unidades que el stock", async () => {
        const { result } = await usarCarrito();
        const cocinilla = result.current.tienda.obtenerProducto(23); // stock 1

        let respuesta;
        act(() => { respuesta = result.current.carrito.agregar(cocinilla); });
        expect(respuesta.ok).toBeTrue();
        act(() => { respuesta = result.current.carrito.agregar(cocinilla); });
        expect(respuesta.ok).toBeFalse();
        expect(respuesta.mensaje).toContain("Solo hay 1");

        act(() => result.current.carrito.cambiarCantidad(23, 5));
        expect(result.current.carrito.items).toEqual([{ id: 23, cantidad: 1 }]);
        act(() => result.current.carrito.cambiarCantidad(23, -1));
        expect(result.current.carrito.items).toEqual([]);
    });

    it("valida los tres cupones contra la API", async () => {
        prepararStorage({ carrito: [{ id: 21, cantidad: 2 }] }); // termo $44.990
        const { result } = await usarCarrito();
        const casos = [["malada33", 33], ["BLACKFRIDAY", 50], [" xmas2026 ", 44]];

        for (const [codigo, porcentaje] of casos) {
            let respuesta;
            await act(async () => { respuesta = await result.current.carrito.aplicarCupon(codigo); });
            expect(respuesta.ok).toBeTrue();
            const descuento = Math.round(89980 * porcentaje / 100);
            expect(result.current.carrito.totales.descuento).toBe(descuento);
            expect(result.current.carrito.totales.total).toBe(89980 - descuento);
        }
        expect(leerStorage(CLAVES.cupon).codigo).toBe("XMAS2026");
    });

    it("rechaza cupones vacios, inexistentes o con el carrito vacio", async () => {
        const { result } = await usarCarrito();
        let respuesta;

        await act(async () => { respuesta = await result.current.carrito.aplicarCupon(""); });
        expect(respuesta.mensaje).toBe("Escribe un codigo de descuento.");
        await act(async () => { respuesta = await result.current.carrito.aplicarCupon("MALADA33"); });
        expect(respuesta.mensaje).toBe("Agrega productos antes de usar un cupon.");

        act(() => { result.current.carrito.agregar(result.current.tienda.obtenerProducto(1)); });
        await act(async () => { respuesta = await result.current.carrito.aplicarCupon("FELIZ18"); });
        expect(respuesta.mensaje).toBe('El cupon "FELIZ18" no existe.');
        expect(result.current.carrito.cupon).toBeNull();
    });

    it("finaliza la compra: crea la boleta en el backend, recarga el stock y vacia el carrito", async () => {
        prepararStorage({ sesion: CLIENTE, carrito: [{ id: 1, cantidad: 3 }] });
        const { result } = await usarCarrito();
        await act(() => result.current.carrito.aplicarCupon("BLACKFRIDAY"));

        let respuesta;
        await act(async () => { respuesta = await result.current.carrito.finalizarCompra(); });
        expect(respuesta.ok).toBeTrue();
        expect(respuesta.total).toBe(Math.round(3 * 159990 / 2));
        expect(db.boletas[0]).toEqual(jasmine.objectContaining({ cupon: "BLACKFRIDAY", total: respuesta.total }));
        expect(result.current.carrito.items).toEqual([]);
        expect(result.current.carrito.cupon).toBeNull();
        await esperarQue(() => result.current.tienda.obtenerProducto(1).stock === 11);

        await act(async () => { respuesta = await result.current.carrito.finalizarCompra(); });
        expect(respuesta.ok).toBeFalse();
    });

    it("si el backend rechaza la compra el carrito se mantiene", async () => {
        prepararStorage({ sesion: CLIENTE, carrito: [{ id: 1, cantidad: 2 }] });
        const { result } = await usarCarrito();
        db.productos.find(p => p.id === 1).stock = 1; // alguien compro antes

        let respuesta;
        await act(async () => { respuesta = await result.current.carrito.finalizarCompra(); });
        expect(respuesta).toEqual({ ok: false, mensaje: "Solo quedan 1 unidades de Zapatilla Salomon X Ultra 4 GTX." });
        expect(result.current.carrito.items).toEqual([{ id: 1, cantidad: 2 }]);
    });

    it("carga carritos antiguos que guardaban el producto completo y descarta datos invalidos", async () => {
        prepararStorage({ carrito: [{ id: "2", nombre: "Zapatilla", cantidad: 1 }, { cantidad: 4 }, null] });
        const { result } = await usarCarrito();
        expect(result.current.carrito.items).toEqual([{ id: 2, cantidad: 1 }]);

        act(() => result.current.carrito.quitar(2));
        expect(result.current.carrito.items).toEqual([]);
    });
});
