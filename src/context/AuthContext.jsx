// ============================================================
// HikeShop - Contexto de autenticacion y usuarios
// La sesion (tokens JWT + datos del usuario) la entrega el backend y se
// guarda en localStorage para que siga activa al recargar la pagina.
// Roles: Administrador (todo), Vendedor (productos y boletas), Cliente (tienda)
// ============================================================

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../services/api";

export const ROLES = ["Administrador", "Vendedor", "Cliente"];

// El backend usa ADMINISTRADOR / VENDEDOR / CLIENTE; la interfaz muestra "Administrador"
export function aUsuario(datos) {
    return {
        ...datos,
        tipo: datos.rol.charAt(0) + datos.rol.slice(1).toLowerCase(),
        fechaNacimiento: datos.fechaNacimiento || ""
    };
}

// Valores del formulario -> cuerpo que espera la API
export function aUsuarioApi(valores) {
    return {
        run: String(valores.run).trim().toUpperCase(),
        nombre: valores.nombre,
        apellidos: valores.apellidos,
        correo: valores.correo,
        clave: valores.clave ? valores.clave : null,
        fechaNacimiento: valores.fechaNacimiento || null,
        rol: valores.tipo ? valores.tipo.toUpperCase() : null,
        activo: valores.activo === undefined ? null : String(valores.activo) === "true",
        region: valores.region,
        comuna: valores.comuna,
        direccion: valores.direccion
    };
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [sesion, setSesion] = useState(api.leerSesion);
    const [usuarios, setUsuarios] = useState([]);
    const [cargandoUsuarios, setCargandoUsuarios] = useState(false);
    const [errorUsuarios, setErrorUsuarios] = useState(null);

    // Si la API renueva el token o la sesion expira, el estado se actualiza solo
    useEffect(() => api.escucharSesion(setSesion), []);

    const usuarioActivo = useMemo(() => (sesion ? aUsuario(sesion.usuario) : null), [sesion]);
    const tipo = usuarioActivo ? usuarioActivo.tipo : null;
    const esAdmin = tipo === "Administrador";

    // La lista de usuarios solo la puede pedir el administrador
    const cargarUsuarios = useCallback(async () => {
        setCargandoUsuarios(true);
        setErrorUsuarios(null);
        try {
            setUsuarios((await api.listarUsuarios()).map(aUsuario));
        } catch (error) {
            setErrorUsuarios(error.message);
        } finally {
            setCargandoUsuarios(false);
        }
    }, []);

    useEffect(() => {
        if (esAdmin) cargarUsuarios();
        else setUsuarios([]);
    }, [esAdmin, cargarUsuarios]);

    // ------------------------------------------------------------
    // Inicio y cierre de sesion
    // ------------------------------------------------------------
    async function login(correo, clave) {
        try {
            const nueva = await api.iniciarSesion(String(correo).trim(), clave);
            api.guardarSesion(nueva);
            const usuario = aUsuario(nueva.usuario);
            return { ok: true, mensaje: `Hola de nuevo, ${usuario.nombre}. Entrando como ${usuario.tipo}...`, usuario };
        } catch (error) {
            return { ok: false, mensaje: error.message };
        }
    }

    function logout() {
        api.guardarSesion(null);
    }

    // Registro desde la tienda: el backend siempre crea un Cliente
    function registrar(datos) {
        return api.resultado(api.registrarCliente(aUsuarioApi({ ...datos, tipo: "", activo: undefined })),
            "Cuenta creada correctamente. Ya puedes iniciar sesion.");
    }

    // ------------------------------------------------------------
    // CRUD de usuarios (panel del administrador)
    // ------------------------------------------------------------
    async function crearUsuario(datos) {
        const respuesta = await api.resultado(api.crearUsuario(aUsuarioApi(datos)), "Usuario creado correctamente.");
        if (respuesta.ok) setUsuarios(lista => [...lista, aUsuario(respuesta.datos)]);
        return { ...respuesta, usuario: respuesta.ok ? aUsuario(respuesta.datos) : undefined };
    }

    async function editarUsuario(id, datos) {
        const respuesta = await api.resultado(api.editarUsuario(id, aUsuarioApi(datos)),
            editado => `Usuario "${editado.nombre}" actualizado correctamente.`);
        if (!respuesta.ok) return respuesta;

        const usuario = aUsuario(respuesta.datos);
        setUsuarios(lista => lista.map(u => (u.id === id ? usuario : u)));
        // Si edito su propia cuenta, la sesion guardada se actualiza
        if (sesion && sesion.usuario.id === id) api.guardarSesion({ ...sesion, usuario: respuesta.datos });
        return { ...respuesta, usuario };
    }

    async function eliminarUsuario(id) {
        const respuesta = await api.resultado(api.eliminarUsuario(id), "Usuario eliminado.");
        if (respuesta.ok) setUsuarios(lista => lista.filter(u => u.id !== id));
        return respuesta;
    }

    const valor = {
        usuarios,
        cargandoUsuarios,
        errorUsuarios,
        cargarUsuarios,
        usuarioActivo,
        esAdmin,
        // Administrador y Vendedor pueden entrar al panel
        esPersonal: esAdmin || tipo === "Vendedor",
        login,
        logout,
        registrar,
        crearUsuario,
        editarUsuario,
        eliminarUsuario
    };

    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const contexto = useContext(AuthContext);
    if (!contexto) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return contexto;
}
