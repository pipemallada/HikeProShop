// ============================================================
// HikeShop - Contexto de autenticacion y usuarios
// Guarda la lista de usuarios y la sesion activa en localStorage.
// Roles: Administrador (todo), Vendedor (solo ver el panel), Cliente
// ============================================================

import { createContext, useContext, useEffect, useState } from "react";
import { CLAVES, borrar, guardar, leer } from "../utils/storage";

// Usuario administrador que se crea la primera vez que se abre la tienda
export const ADMIN_INICIAL = {
    run: "190110222",
    nombre: "Luis Felipe",
    apellidos: "Mallada",
    correo: "pipemallada@duoc.cl",
    clave: "Hike2026",
    fechaNacimiento: "",
    tipo: "Administrador",
    region: "Región Metropolitana",
    comuna: "Providencia",
    direccion: "Av. Providencia 2150"
};

export const ROLES = ["Administrador", "Vendedor", "Cliente"];

const AuthContext = createContext(null);

function cargarUsuarios() {
    const guardados = leer(CLAVES.usuarios, []);
    return Array.isArray(guardados) && guardados.length > 0 ? guardados : [ADMIN_INICIAL];
}

const mismoCorreo = (a, b) => String(a).toLowerCase().trim() === String(b).toLowerCase().trim();

export function AuthProvider({ children }) {
    const [usuarios, setUsuarios] = useState(cargarUsuarios);
    const [usuarioActivo, setUsuarioActivo] = useState(() => leer(CLAVES.usuarioActivo, null));

    // Cada cambio de estado se refleja en localStorage
    useEffect(() => {
        guardar(CLAVES.usuarios, usuarios);
    }, [usuarios]);

    useEffect(() => {
        if (usuarioActivo) guardar(CLAVES.usuarioActivo, usuarioActivo);
        else borrar(CLAVES.usuarioActivo);
    }, [usuarioActivo]);

    // ------------------------------------------------------------
    // Inicio y cierre de sesion
    // ------------------------------------------------------------
    function login(correo, clave) {
        const encontrado = usuarios.find(u => mismoCorreo(u.correo, correo) && u.clave === clave);
        if (!encontrado) {
            return { ok: false, mensaje: "Correo o contraseña incorrectos. Revisa tus datos." };
        }
        setUsuarioActivo(encontrado);
        return { ok: true, mensaje: `Hola de nuevo, ${encontrado.nombre}. Entrando como ${encontrado.tipo}...`, usuario: encontrado };
    }

    function logout() {
        setUsuarioActivo(null);
    }

    // ------------------------------------------------------------
    // Revisa que el RUN y el correo no esten usados por OTRO usuario
    // ------------------------------------------------------------
    function revisarDuplicados(datos, runOriginal = null) {
        const otros = usuarios.filter(u => u.run !== runOriginal);
        if (otros.some(u => u.run === datos.run)) return "Ya existe un usuario con ese RUN.";
        if (otros.some(u => mismoCorreo(u.correo, datos.correo))) return "Ya existe un usuario con ese correo.";
        return null;
    }

    function normalizarDatos(datos) {
        return {
            run: String(datos.run).trim().toUpperCase(),
            nombre: String(datos.nombre).trim(),
            apellidos: String(datos.apellidos).trim(),
            correo: String(datos.correo).trim(),
            clave: datos.clave,
            fechaNacimiento: datos.fechaNacimiento || "",
            tipo: datos.tipo || "Cliente",
            region: datos.region,
            comuna: datos.comuna,
            direccion: String(datos.direccion).trim()
        };
    }

    // Registro desde la tienda: siempre crea un Cliente
    function registrar(datos) {
        const usuario = normalizarDatos({ ...datos, tipo: "Cliente" });
        const error = revisarDuplicados(usuario);
        if (error) return { ok: false, mensaje: error };
        setUsuarios(lista => [...lista, usuario]);
        return { ok: true, mensaje: "Cuenta creada correctamente. Ya puedes iniciar sesion.", usuario };
    }

    // Creacion desde el panel: el administrador elige el rol
    function crearUsuario(datos) {
        const usuario = normalizarDatos(datos);
        const error = revisarDuplicados(usuario);
        if (error) return { ok: false, mensaje: error };
        setUsuarios(lista => [...lista, usuario]);
        return { ok: true, mensaje: "Usuario creado correctamente.", usuario };
    }

    function editarUsuario(runOriginal, datos) {
        if (!usuarios.some(u => u.run === runOriginal)) return { ok: false, mensaje: "El usuario no existe." };

        const usuario = normalizarDatos(datos);
        const error = revisarDuplicados(usuario, runOriginal);
        if (error) return { ok: false, mensaje: error.replace("Ya existe un", "Ya existe otro") };

        setUsuarios(lista => lista.map(u => u.run === runOriginal ? usuario : u));

        // Si edito su propia cuenta, la sesion abierta se actualiza
        if (usuarioActivo && usuarioActivo.run === runOriginal) setUsuarioActivo(usuario);

        return { ok: true, mensaje: `Usuario "${usuario.nombre}" actualizado correctamente.`, usuario };
    }

    function eliminarUsuario(run) {
        if (usuarioActivo && usuarioActivo.run === run) {
            return { ok: false, mensaje: "No puedes eliminar tu propia cuenta mientras la estas usando." };
        }
        setUsuarios(lista => lista.filter(u => u.run !== run));
        return { ok: true, mensaje: "Usuario eliminado." };
    }

    const tipo = usuarioActivo ? usuarioActivo.tipo : null;

    const valor = {
        usuarios,
        usuarioActivo,
        esAdmin: tipo === "Administrador",
        // Administrador y Vendedor pueden entrar al panel
        esPersonal: tipo === "Administrador" || tipo === "Vendedor",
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
