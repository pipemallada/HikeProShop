import { useLocation } from "react-router-dom";

// Muestra el aviso que deja una redireccion (por ejemplo, al intentar
// entrar al panel sin permisos)
export default function AvisoRuta() {
    const { state } = useLocation();
    if (!state || !state.aviso) return null;

    return (
        <div className="alert alert-warning d-flex align-items-center gap-2" role="alert">
            <i className="bi bi-exclamation-triangle"></i>
            <span>{state.aviso}</span>
        </div>
    );
}
