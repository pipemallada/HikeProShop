import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCarrito } from "../../context/CarritoContext";

export const ENLACES = [
    { ruta: "/", texto: "Inicio" },
    { ruta: "/productos", texto: "Productos" },
    { ruta: "/nosotros", texto: "Nosotros" },
    { ruta: "/blogs", texto: "Blogs" },
    { ruta: "/contacto", texto: "Contacto" }
];

// Barra de navegacion de la tienda. El menu movil se abre y cierra con
// estado de React (no necesita el JavaScript de Bootstrap)
export default function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const { usuarioActivo, esPersonal, logout } = useAuth();
    const { cantidadTotal } = useCarrito();
    const { pathname } = useLocation();
    const navigate = useNavigate();

    // Al cambiar de pagina el menu movil se cierra
    useEffect(() => {
        setMenuAbierto(false);
    }, [pathname]);

    function cerrarSesion() {
        logout();
        navigate("/");
    }

    return (
        <header className="encabezado-hike">
            <nav className="navbar navbar-expand-lg nav-hike">
                <div className="container">

                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <i className="bi bi-compass-fill fs-3 me-2"></i>
                        <span>HikeShop</span>
                    </Link>

                    <button className="navbar-toggler" type="button" aria-controls="menu-principal"
                        aria-expanded={menuAbierto} aria-label="Activar navegacion"
                        onClick={() => setMenuAbierto(abierto => !abierto)}>
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className={`collapse navbar-collapse${menuAbierto ? " show" : ""}`} id="menu-principal">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            {ENLACES.map(enlace => (
                                <li className="nav-item" key={enlace.ruta}>
                                    <NavLink className="nav-link" to={enlace.ruta} end={enlace.ruta === "/"}>
                                        {enlace.texto}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        {/* Sesion y carrito de compra */}
                        <div className="d-flex align-items-center flex-wrap gap-3 mt-3 mt-lg-0 icon-links">
                            {usuarioActivo && (
                                <span className="d-flex align-items-center">
                                    <span className="fw-bold me-2">Hola, {usuarioActivo.nombre}</span>
                                    {esPersonal && (
                                        <Link to="/admin" className="btn btn-sm btn-hike-claro me-2">Panel</Link>
                                    )}
                                    <button className="btn btn-sm btn-hike-claro" onClick={cerrarSesion}>Salir</button>
                                </span>
                            )}
                            <Link to="/carrito" title="Ver carrito" className="position-relative">
                                <i className="bi bi-cart3 fs-4"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill badge-hike"
                                    data-testid="contador-carrito">
                                    {cantidadTotal}
                                </span>
                            </Link>
                            <Link to="/login" title="Ingresar o registrarse"><i className="bi bi-person-circle fs-4"></i></Link>
                        </div>
                    </div>

                </div>
            </nav>
        </header>
    );
}
