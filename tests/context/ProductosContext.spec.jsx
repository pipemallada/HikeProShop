import { act, renderHook } from "@testing-library/react";
import { ProductosProvider, useProductos } from "../../src/context/ProductosContext";
import { productosIniciales } from "../../src/data/productos";
import { CLAVES } from "../../src/utils/storage";
import { leerStorage, limpiarStorage, prepararStorage } from "../helpers";

const DATOS = {
    codigo: "equ008", nombre: "Casco Petzl Boreo", categoria: "Equipamiento", tipo: "Casco",
    descripcion: "Casco de escalada", precio: "79990", stock: "6", stockCritico: "", imagen: "https://ejemplo.com/casco.jpg"
};

const usarProductos = () => renderHook(() => useProductos(), { wrapper: ProductosProvider });

describe("ProductosContext (CRUD)", () => {

    beforeEach(limpiarStorage);

    it("parte con el catalogo inicial de 30 productos y lo guarda", () => {
        const { result } = usarProductos();
        expect(result.current.productos.length).toBe(30);
        expect(leerStorage(CLAVES.productos).length).toBe(30);
        expect(result.current.obtenerProducto("1").codigo).toBe("CAL001");
        expect(result.current.obtenerProducto(999)).toBeNull();
    });

    it("usa la lista guardada en localStorage si existe", () => {
        prepararStorage({ productos: [productosIniciales[0]] });
        const { result } = usarProductos();
        expect(result.current.productos.length).toBe(1);
    });

    it("CREATE: agrega un producto con la imagen por URL y un id nuevo", () => {
        const { result } = usarProductos();

        let respuesta;
        act(() => { respuesta = result.current.crearProducto(DATOS); });
        expect(respuesta.ok).toBeTrue();
        expect(respuesta.producto).toEqual(jasmine.objectContaining({
            id: 31, codigo: "EQU008", precio: 79990, stock: 6, stockCritico: 0, imagen: "https://ejemplo.com/casco.jpg"
        }));
        expect(result.current.productos.length).toBe(31);
        expect(leerStorage(CLAVES.productos)[30].imagen).toBe("https://ejemplo.com/casco.jpg");

        act(() => { respuesta = result.current.crearProducto({ ...DATOS, codigo: "cal001" }); });
        expect(respuesta.mensaje).toBe("Ya existe un producto con ese codigo.");
    });

    it("UPDATE: edita los datos y no permite repetir el codigo de otro producto", () => {
        const { result } = usarProductos();

        let respuesta;
        act(() => { respuesta = result.current.editarProducto(1, { ...DATOS, codigo: "CAL001", precio: "99990" }); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.obtenerProducto(1).precio).toBe(99990);
        expect(result.current.obtenerProducto(1).id).toBe(1);

        act(() => { respuesta = result.current.editarProducto(1, { ...DATOS, codigo: "CAL002" }); });
        expect(respuesta.mensaje).toBe("Ya existe otro producto con ese codigo.");

        act(() => { respuesta = result.current.editarProducto(500, DATOS); });
        expect(respuesta.ok).toBeFalse();
    });

    it("DELETE: elimina y el siguiente id sigue siendo unico", () => {
        const { result } = usarProductos();

        act(() => { result.current.eliminarProducto(30); });
        expect(result.current.productos.length).toBe(29);

        let respuesta;
        act(() => { respuesta = result.current.eliminarProducto(30); });
        expect(respuesta.ok).toBeFalse();

        act(() => { respuesta = result.current.crearProducto(DATOS); });
        expect(respuesta.producto.id).toBe(30);
    });

    it("descuenta stock al registrar una compra sin bajar de 0", () => {
        const { result } = usarProductos();
        act(() => result.current.descontarStock([{ id: 1, cantidad: 4 }, { id: 23, cantidad: 9 }]));
        expect(result.current.obtenerProducto(1).stock).toBe(10);
        expect(result.current.obtenerProducto(23).stock).toBe(0);
    });
});
