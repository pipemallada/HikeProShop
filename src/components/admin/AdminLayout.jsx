import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Footer from "../layout/Footer";
import AvisoRuta from "../layout/AvisoRuta";

// soloAdmin: el Vendedor no ve esas opciones (solo productos y boletas)
const MENU = [
    { ruta: "/admin", icono: "bi-speedometer2", texto: "Inicio", fin: true },
    { ruta: "/admin/productos", icono: "bi-box-seam", texto: "Listado de productos", fin: true },
    { ruta: "/admin/productos/nuevo", icono: "bi-plus-square", texto: "Nuevo producto", soloAdmin: true },
    { ruta: "/admin/productos/editar", icono: "bi-pencil-square", texto: "Editar producto", soloAdmin: true },
    { ruta: "/admin/boletas", icono: "bi-receipt", texto: "Boletas" },
    { ruta: "/admin/usuarios", icono: "bi-people", texto: "Listado de usuarios", fin: true, soloAdmin: true },
    { ruta: "/admin/usuarios/nuevo", icono: "bi-person-plus", texto: "Nuevo usuario", soloAdmin: true },
    { ruta: "/admin/usuarios/editar", icono: "bi-pencil-square", texto: "Editar usuario", soloAdmin: true }
];

export default function AdminLayout() {
    const { usuarioActivo, esAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    function cerrarSesion() {
        logout();
        navigate("/");
    }

    return (
        <>
            <header className="encabezado-hike">
                <nav className="navbar nav-hike">
                    <div className="container">
                        <Link className="navbar-brand d-flex align-items-center" to="/admin">
                            <i className="bi bi-compass-fill fs-3 me-2"></i>
                            <span>HikeShop <small className="fw-normal">Administracion</small></span>
                        </Link>
                        <div className="d-flex align-items-center gap-3 icon-links">
                            <span><i className="bi bi-person-badge me-1"></i>
                                <span data-testid="nombre-admin">{usuarioActivo.nombre} ({usuarioActivo.tipo})</span>
                            </span>
                            <Link to="/" title="Ver la tienda"><i className="bi bi-shop fs-5"></i></Link>
                            <button className="btn btn-sm btn-hike-claro" onClick={cerrarSesion}>Salir</button>
                        </div>
                    </div>
                </nav>
            </header>

            <main className="container my-4" key={pathname}>
                <div className="row g-4">
                    <div className="col-12 col-lg-3">
                        <nav className="menu-lateral" aria-label="Menu de administracion">
                            <h2 className="mb-3">Menu</h2>
                            {MENU.filter(opcion => esAdmin || !opcion.soloAdmin).map(opcion => (
                                <NavLink key={opcion.ruta} to={opcion.ruta} end={opcion.fin}
                                    className={({ isActive }) => (isActive ? "activo" : "")}>
                                    <i className={`bi ${opcion.icono} me-2`}></i>{opcion.texto}
                                </NavLink>
                            ))}
                            <Link to="/"><i className="bi bi-shop me-2"></i>Volver a la tienda</Link>
                        </nav>
                    </div>

                    <div className="col-12 col-lg-9">
                        <AvisoRuta />
                        <Outlet />
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
