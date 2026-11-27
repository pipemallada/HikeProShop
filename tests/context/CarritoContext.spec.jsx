import { act, renderHook } from "@testing-library/react";
import { ProductosProvider, useProductos } from "../../src/context/ProductosContext";
import { CarritoProvider, useCarrito } from "../../src/context/CarritoContext";
import { CLAVES } from "../../src/utils/storage";
import { leerStorage, limpiarStorage, prepararStorage } from "../helpers";

const Proveedores = ({ children }) => (
    <ProductosProvider><CarritoProvider>{children}</CarritoProvider></ProductosProvider>
);

// Se expone el carrito y los productos juntos para revisar el stock
const usarCarrito = () => renderHook(() => ({ carrito: useCarrito(), tienda: useProductos() }), { wrapper: Proveedores });

describe("CarritoContext", () => {

    beforeEach(limpiarStorage);

    it("agrega productos, cuenta unidades y lo guarda en localStorage", () => {
        const { result } = usarCarrito();
        const carpa = result.current.tienda.obtenerProducto(16);

        act(() => { result.current.carrito.agregar(carpa); });
        act(() => { result.current.carrito.agregar(carpa); });

        expect(result.current.carrito.cantidadTotal).toBe(2);
        expect(result.current.carrito.totales.subtotal).toBe(2 * 449990);
        expect(leerStorage(CLAVES.carrito)).toEqual([{ id: 16, cantidad: 2 }]);
    });

    it("no deja agregar mas unidades que el stock", () => {
        const { result } = usarCarrito();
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

    it("aplica los tres cupones de la tienda", () => {
        prepararStorage({ carrito: [{ id: 21, cantidad: 2 }] }); // termo $44.990
        const { result } = usarCarrito();
        const casos = [["malada33", 33], ["BLACKFRIDAY", 50], [" xmas2026 ", 44]];

        casos.forEach(([codigo, porcentaje]) => {
            let respuesta;
            act(() => { respuesta = result.current.carrito.aplicarCupon(codigo); });
            expect(respuesta.ok).toBeTrue();
            const descuento = Math.round(89980 * porcentaje / 100);
            expect(result.current.carrito.totales.descuento).toBe(descuento);
            expect(result.current.carrito.totales.total).toBe(89980 - descuento);
        });
        expect(leerStorage(CLAVES.cupon).codigo).toBe("XMAS2026");
    });

    it("rechaza cupones vacios, inexistentes o con el carrito vacio", () => {
        const { result } = usarCarrito();
        let respuesta;

        act(() => { respuesta = result.current.carrito.aplicarCupon(""); });
        expect(respuesta.mensaje).toBe("Escribe un codigo de descuento.");
        act(() => { respuesta = result.current.carrito.aplicarCupon("FELIZ18"); });
        expect(respuesta.mensaje).toBe('El cupon "FELIZ18" no existe.');
        act(() => { respuesta = result.current.carrito.aplicarCupon("MALADA33"); });
        expect(respuesta.mensaje).toBe("Agrega productos antes de usar un cupon.");
        expect(result.current.carrito.cupon).toBeNull();
    });

    it("finaliza la compra: descuenta stock y vacia el carrito y el cupon", () => {
        prepararStorage({ carrito: [{ id: 1, cantidad: 3 }] });
        const { result } = usarCarrito();
        act(() => { result.current.carrito.aplicarCupon("BLACKFRIDAY"); });

        let respuesta;
        act(() => { respuesta = result.current.carrito.finalizarCompra(); });
        expect(respuesta).toEqual({ ok: true, total: Math.round(3 * 159990 / 2) });
        expect(result.current.tienda.obtenerProducto(1).stock).toBe(11);
        expect(result.current.carrito.items).toEqual([]);
        expect(result.current.carrito.cupon).toBeNull();

        act(() => { respuesta = result.current.carrito.finalizarCompra(); });
        expect(respuesta.ok).toBeFalse();
    });

    it("carga carritos antiguos que guardaban el producto completo y descarta datos invalidos", () => {
        prepararStorage({ carrito: [{ id: "2", nombre: "Zapatilla", cantidad: 1 }, { cantidad: 4 }, null] });
        const { result } = usarCarrito();
        expect(result.current.carrito.items).toEqual([{ id: 2, cantidad: 1 }]);

        act(() => result.current.carrito.quitar(2));
        expect(result.current.carrito.items).toEqual([]);
    });
});
