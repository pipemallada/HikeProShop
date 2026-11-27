import { act, renderHook } from "@testing-library/react";
import { AuthProvider, useAuth } from "../../src/context/AuthContext";
import { CLAVES } from "../../src/utils/storage";
import { crearToken } from "../apiFalsa";
import { ADMIN, CLIENTE, db, leerStorage, limpiarStorage, prepararStorage, esperarQue } from "../helpers";

const NUEVO = {
    run: "202020208", nombre: "Ana", apellidos: "Perez", correo: "ana@duoc.cl", clave: "abcd",
    region: "Región del Maule", comuna: "Talca", direccion: "Calle 2"
};

const usarAuth = () => renderHook(() => useAuth(), { wrapper: AuthProvider });

async function usarAuthComoAdmin() {
    prepararStorage({ sesion: ADMIN });
    const hook = usarAuth();
    await esperarQue(() => hook.result.current.usuarios.length === 3);
    return hook;
}

describe("AuthContext", () => {

    beforeEach(limpiarStorage);

    it("sin sesion guardada parte sin usuario activo", () => {
        const { result } = usarAuth();
        expect(result.current.usuarioActivo).toBeNull();
        expect(result.current.esPersonal).toBeFalse();
    });

    it("inicia sesion contra la API, guarda los tokens y la cierra", async () => {
        const { result } = usarAuth();

        let respuesta;
        await act(async () => { respuesta = await result.current.login("PIPEMALLADA@duoc.cl", "Hike2026"); });
        expect(respuesta.ok).toBeTrue();
        expect(respuesta.mensaje).toContain("Entrando como Administrador");
        expect(result.current.usuarioActivo.nombre).toBe("Luis Felipe");
        expect(result.current.esAdmin).toBeTrue();
        expect(result.current.esPersonal).toBeTrue();
        expect(leerStorage(CLAVES.sesion).accessToken).toContain(".");
        expect(leerStorage(CLAVES.sesion).usuario.clave).toBeUndefined();

        act(() => result.current.logout());
        expect(result.current.usuarioActivo).toBeNull();
        expect(window.localStorage.getItem(CLAVES.sesion)).toBeNull();
    });

    it("rechaza credenciales incorrectas y cuentas desactivadas", async () => {
        db.usuarios.find(u => u.id === CLIENTE.id).activo = false;
        const { result } = usarAuth();

        let respuesta;
        await act(async () => { respuesta = await result.current.login("pipemallada@duoc.cl", "otra"); });
        expect(respuesta).toEqual({ ok: false, mensaje: "Correo o contraseña incorrectos. Revisa tus datos." });

        await act(async () => { respuesta = await result.current.login(CLIENTE.correo, CLIENTE.clave); });
        expect(respuesta.mensaje).toContain("desactivada");
        expect(result.current.usuarioActivo).toBeNull();
    });

    it("la sesion sigue activa al recargar y se descarta si el refreshToken vencio", () => {
        prepararStorage({ sesion: CLIENTE });
        expect(usarAuth().result.current.usuarioActivo.tipo).toBe("Cliente");

        const vencida = { ...leerStorage(CLAVES.sesion), refreshToken: crearToken(CLIENTE, "refresh", -10) };
        window.localStorage.setItem(CLAVES.sesion, JSON.stringify(vencida));
        expect(usarAuth().result.current.usuarioActivo).toBeNull();
        expect(window.localStorage.getItem(CLAVES.sesion)).toBeNull();
    });

    it("registra clientes nuevos (siempre como Cliente) y muestra los errores del backend", async () => {
        const { result } = usarAuth();

        let respuesta;
        await act(async () => { respuesta = await result.current.registrar({ ...NUEVO, tipo: "Administrador" }); });
        expect(respuesta.ok).toBeTrue();
        expect(db.usuarios.find(u => u.run === NUEVO.run).rol).toBe("CLIENTE");

        await act(async () => { respuesta = await result.current.registrar({ ...NUEVO, run: "111111119" }); });
        expect(respuesta.mensaje).toBe("Ya existe un usuario con ese correo.");

        await act(async () => { respuesta = await result.current.registrar({ ...NUEVO, correo: "otra@duoc.cl" }); });
        expect(respuesta.mensaje).toBe("Ya existe un usuario con ese RUN.");
    });

    it("el administrador carga, crea, edita y elimina usuarios", async () => {
        const { result } = await usarAuthComoAdmin();

        let respuesta;
        await act(async () => { respuesta = await result.current.crearUsuario({ ...NUEVO, tipo: "Vendedor" }); });
        expect(respuesta.ok).toBeTrue();
        const ana = result.current.usuarios.find(u => u.run === NUEVO.run);
        expect(ana.tipo).toBe("Vendedor");

        await act(async () => { respuesta = await result.current.editarUsuario(CLIENTE.id, { ...CLIENTE, tipo: "Cliente", correo: "ana@duoc.cl" }); });
        expect(respuesta.mensaje).toBe("Ya existe otro usuario con ese correo.");

        await act(async () => { respuesta = await result.current.editarUsuario(CLIENTE.id, { ...CLIENTE, tipo: "Cliente", nombre: "Camila Andrea", activo: "false" }); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarios.find(u => u.id === CLIENTE.id)).toEqual(jasmine.objectContaining({ nombre: "Camila Andrea", activo: false }));

        await act(async () => { respuesta = await result.current.eliminarUsuario(ana.id); });
        expect(respuesta.ok).toBeTrue();
        expect(result.current.usuarios.some(u => u.id === ana.id)).toBeFalse();
    });

    it("no deja eliminar la propia cuenta y actualiza la sesion al editarla", async () => {
        const { result } = await usarAuthComoAdmin();

        let respuesta;
        await act(async () => { respuesta = await result.current.eliminarUsuario(ADMIN.id); });
        expect(respuesta.mensaje).toBe("No puedes eliminar tu propia cuenta mientras la estas usando.");

        await act(async () => { await result.current.editarUsuario(ADMIN.id, { ...ADMIN, tipo: "Administrador", nombre: "Pipe" }); });
        expect(result.current.usuarioActivo.nombre).toBe("Pipe");
        expect(leerStorage(CLAVES.sesion).usuario.nombre).toBe("Pipe");
    });

    it("renueva el accessToken vencido con el refreshToken sin cerrar la sesion", async () => {
        prepararStorage({ sesion: ADMIN });
        window.localStorage.setItem(CLAVES.sesion, JSON.stringify({ ...leerStorage(CLAVES.sesion), accessToken: "token.vencido.x" }));

        const { result } = usarAuth();
        await esperarQue(() => result.current.usuarios.length === 3);
        expect(leerStorage(CLAVES.sesion).accessToken).not.toBe("token.vencido.x");
        expect(result.current.usuarioActivo.nombre).toBe("Luis Felipe");
    });

    it("cierra la sesion si el refreshToken ya no es valido", async () => {
        prepararStorage({ sesion: ADMIN });
        const sesion = leerStorage(CLAVES.sesion);
        window.localStorage.setItem(CLAVES.sesion, JSON.stringify({ ...sesion, accessToken: "x.y.z", refreshToken: crearToken({ id: 99, rol: "ADMINISTRADOR" }, "refresh") }));

        const { result } = usarAuth();
        await esperarQue(() => result.current.usuarioActivo === null);
        expect(result.current.errorUsuarios).toBe("Tu sesion expiro. Inicia sesion de nuevo.");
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
