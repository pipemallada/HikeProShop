import { useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Deja pasar solo a los usuarios con alguno de los roles indicados.
// Sin sesion -> al login. Con sesion pero sin permiso -> fuera del panel.
export default function RutaProtegida({ roles, children }) {
    const { usuarioActivo } = useAuth();
    const location = useLocation();
    const teniaSesion = useRef(false);

    useEffect(() => {
        if (usuarioActivo) teniaSesion.current = true;
    });

    if (!usuarioActivo) {
        // Cerro sesion estando dentro: vuelve a la tienda sin aviso ni ruta pendiente
        if (teniaSesion.current) return <Navigate to="/" replace />;
        return <Navigate to="/login" replace
            state={{ desde: location.pathname, aviso: "Debes iniciar sesion para entrar al panel de administracion." }} />;
    }

    if (roles && !roles.includes(usuarioActivo.tipo)) {
        const destino = usuarioActivo.tipo === "Cliente" ? "/" : "/admin";
        return <Navigate to={destino} replace state={{ aviso: "Tu cuenta no tiene permisos para entrar a esa seccion." }} />;
    }

    return children;
}
