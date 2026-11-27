import { act, renderHook } from "@testing-library/react";
import { ProductosProvider, useProductos } from "../../src/context/ProductosContext";
import { ADMIN, CLIENTE, db, limpiarStorage, prepararStorage, esperarQue } from "../helpers";

const DATOS = {
    codigo: "equ008", nombre: "Casco Petzl Boreo", categoria: "Equipamiento", tipo: "Casco",
    descripcion: "Casco de escalada", precio: "79990", stock: "6", stockCritico: "", imagen: "https://ejemplo.com/casco.jpg"
};

async function usarProductos() {
    const hook = renderHook(() => useProductos(), { wrapper: ProductosProvider });
    await esperarQue(() => hook.result.current.cargando === false);
    return hook;
}

describe("ProductosContext (CRUD contra la API)", () => {

    beforeEach(() => {
        limpiarStorage();
        prepararStorage({ sesion: ADMIN });
    });

    it("carga los 30 productos y las 4 categorias desde la API", async () => {
        const { result } = await usarProductos();
        expect(result.current.productos.length).toBe(30);
        expect(result.current.categorias.map(c => c.nombre)).toEqual(["Calzado", "Vestuario", "Camping", "Equipamiento"]);
        // La categoria llega como objeto y se deja como texto para la interfaz
        expect(result.current.obtenerProducto("1")).toEqual(jasmine.objectContaining({ codigo: "CAL001", categoria: "Calzado", categoriaId: 1 }));
        expect(result.current.obtenerProducto(999)).toBeNull();
    });

    it("muestra un error si el backend no responde y puede reintentar", async () => {
        db.apagado = true;
        const { result } = await usarProductos();
        expect(result.current.error).toContain("No se pudo conectar con el servidor");

        db.apagado = false;
        await act(() => result.current.recargar());
        expect(result.current.error).toBeNull();
        expect(result.current.productos.length).toBe(30);
    });

    it("CREATE: envia el producto con su categoria y lo agrega a la lista", async () => {
        const { result } = await usarProductos();

        let respuesta;
        await act(async () => { respuesta = await result.current.crearProducto(DATOS); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.obtenerProducto(31)).toEqual(jasmine.objectContaining({
            codigo: "EQU008", categoria: "Equipamiento", precio: 79990, stock: 6, stockCritico: 0, imagen: "https://ejemplo.com/casco.jpg"
        }));

        await act(async () => { respuesta = await result.current.crearProducto({ ...DATOS, codigo: "cal001" }); });
        expect(respuesta.mensaje).toBe("Ya existe un producto con ese codigo.");
    });

    it("UPDATE: edita y muestra los errores del backend", async () => {
        const { result } = await usarProductos();

        let respuesta;
        await act(async () => { respuesta = await result.current.editarProducto(1, { ...DATOS, codigo: "CAL001", precio: "99990" }); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.obtenerProducto(1).precio).toBe(99990);

        await act(async () => { respuesta = await result.current.editarProducto(1, { ...DATOS, codigo: "CAL002" }); });
        expect(respuesta.mensaje).toBe("Ya existe otro producto con ese codigo.");

        await act(async () => { respuesta = await result.current.editarProducto(500, DATOS); });
        expect(respuesta).toEqual({ ok: false, mensaje: "Producto no encontrado." });
    });

    it("DELETE: elimina en el backend y en la lista", async () => {
        const { result } = await usarProductos();

        let respuesta;
        await act(async () => { respuesta = await result.current.eliminarProducto(30); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.productos.length).toBe(29);
        expect(db.productos.length).toBe(29);
    });

    it("un cliente recibe 403 si intenta crear productos", async () => {
        prepararStorage({ sesion: CLIENTE });
        const { result } = await usarProductos();

        let respuesta;
        await act(async () => { respuesta = await result.current.crearProducto(DATOS); });
        expect(respuesta).toEqual({ ok: false, mensaje: "Tu cuenta no tiene permisos para esta accion." });
        expect(db.productos.length).toBe(30);
    });
});
