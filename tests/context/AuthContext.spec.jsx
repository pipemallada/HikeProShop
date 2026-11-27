import { act, renderHook } from "@testing-library/react";
import { ADMIN_INICIAL, AuthProvider, useAuth } from "../../src/context/AuthContext";
import { CLAVES } from "../../src/utils/storage";
import { CLIENTE, leerStorage, limpiarStorage, prepararStorage } from "../helpers";

const NUEVO = {
    run: "202020208", nombre: "Ana", apellidos: "Perez", correo: "ana@duoc.cl", clave: "abcd",
    region: "Región del Maule", comuna: "Talca", direccion: "Calle 2"
};

const usarAuth = () => renderHook(() => useAuth(), { wrapper: AuthProvider });

describe("AuthContext", () => {

    beforeEach(limpiarStorage);

    it("crea el administrador inicial la primera vez y lo guarda en localStorage", () => {
        const { result } = usarAuth();
        expect(result.current.usuarios).toEqual([ADMIN_INICIAL]);
        expect(leerStorage(CLAVES.usuarios)[0].correo).toBe("pipemallada@duoc.cl");
        expect(result.current.usuarioActivo).toBeNull();
    });

    it("inicia sesion con las credenciales del admin y la cierra", () => {
        const { result } = usarAuth();

        let respuesta;
        act(() => { respuesta = result.current.login("PIPEMALLADA@duoc.cl", "Hike2026"); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarioActivo.nombre).toBe("Luis Felipe");
        expect(result.current.esAdmin).toBeTrue();
        expect(result.current.esPersonal).toBeTrue();
        expect(leerStorage(CLAVES.usuarioActivo).run).toBe("190110222");

        act(() => result.current.logout());
        expect(result.current.usuarioActivo).toBeNull();
        expect(window.localStorage.getItem(CLAVES.usuarioActivo)).toBeNull();
    });

    it("rechaza credenciales incorrectas", () => {
        const { result } = usarAuth();
        let respuesta;
        act(() => { respuesta = result.current.login("pipemallada@duoc.cl", "otra"); });
        expect(respuesta.ok).toBeFalse();
        expect(respuesta.mensaje).toContain("incorrectos");
        expect(result.current.usuarioActivo).toBeNull();
    });

    it("registra clientes nuevos y evita RUN o correos repetidos", () => {
        const { result } = usarAuth();

        let respuesta;
        act(() => { respuesta = result.current.registrar({ ...NUEVO, tipo: "Administrador" }); });
        expect(respuesta.ok).toBeTrue();
        // Desde la tienda siempre se crea un Cliente, aunque se intente otro rol
        expect(result.current.usuarios[1].tipo).toBe("Cliente");

        act(() => { respuesta = result.current.registrar({ ...NUEVO, run: "111111111" }); });
        expect(respuesta.mensaje).toBe("Ya existe un usuario con ese correo.");

        act(() => { respuesta = result.current.registrar({ ...NUEVO, correo: "otra@duoc.cl" }); });
        expect(respuesta.mensaje).toBe("Ya existe un usuario con ese RUN.");
        expect(result.current.usuarios.length).toBe(2);
    });

    it("permite al administrador crear, editar y eliminar usuarios", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], sesion: ADMIN_INICIAL });
        const { result } = usarAuth();

        let respuesta;
        act(() => { respuesta = result.current.crearUsuario({ ...NUEVO, tipo: "Vendedor" }); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarios.find(u => u.run === NUEVO.run).tipo).toBe("Vendedor");

        act(() => { respuesta = result.current.editarUsuario(CLIENTE.run, { ...CLIENTE, correo: "ana@duoc.cl" }); });
        expect(respuesta.mensaje).toBe("Ya existe otro usuario con ese correo.");

        act(() => { respuesta = result.current.editarUsuario(CLIENTE.run, { ...CLIENTE, nombre: "Camila Andrea" }); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarios.find(u => u.run === CLIENTE.run).nombre).toBe("Camila Andrea");

        act(() => { respuesta = result.current.editarUsuario("999", CLIENTE); });
        expect(respuesta.ok).toBeFalse();

        act(() => { respuesta = result.current.eliminarUsuario(CLIENTE.run); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarios.some(u => u.run === CLIENTE.run)).toBeFalse();
    });

    it("no deja eliminar la propia cuenta y actualiza la sesion al editarla", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL], sesion: ADMIN_INICIAL });
        const { result } = usarAuth();

        let respuesta;
        act(() => { respuesta = result.current.eliminarUsuario(ADMIN_INICIAL.run); });
        expect(respuesta.ok).toBeFalse();

        act(() => { result.current.editarUsuario(ADMIN_INICIAL.run, { ...ADMIN_INICIAL, nombre: "Pipe" }); });
        expect(result.current.usuarioActivo.nombre).toBe("Pipe");
    });

    it("lanza un error claro si se usa fuera del proveedor", async () => {
        // React (modo desarrollo) tambien reporta el error como error global del navegador;
        // spyOnGlobalErrorsAsync lo captura para que Jasmine no lo cuente como fallo
        await jasmine.spyOnGlobalErrorsAsync(async erroresGlobales => {
            spyOn(console, "error");
            expect(() => renderHook(() => useAuth())).toThrowError(/AuthProvider/);
            expect(erroresGlobales).toHaveBeenCalledWith(jasmine.objectContaining({ message: jasmine.stringMatching(/AuthProvider/) }));
        });
    });
});
