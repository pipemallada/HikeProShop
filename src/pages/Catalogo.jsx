import { NavLink, useParams } from "react-router-dom";
import CatalogoProductos from "../components/CatalogoProductos";
import EstadoCarga from "../components/EstadoCarga";
import { useProductos } from "../context/ProductosContext";
import NoEncontrado from "./NoEncontrado";

// Una sola pagina sirve para el catalogo completo (/productos) y para
// cada categoria (/productos/calzado, /productos/camping, ...)
export default function Catalogo() {
    const { categoria: slug } = useParams();
    const { categorias, cargando, error, recargar } = useProductos();

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />;

    const categoria = slug ? categorias.find(c => c.slug === slug) : null;

    if (slug && !categoria) return <NoEncontrado />;

    const claseBoton = ({ isActive }) => `btn ${isActive ? "btn-hike" : "btn-hike-claro"}`;

    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold">{categoria ? categoria.nombre : "Catalogo HikeShop"}</h1>
                <p className="mb-0">
                    {categoria ? categoria.descripcion : "Todos los productos de la tienda: calzado, vestuario, camping y equipamiento."}
                </p>
            </section>

            {/* Navegacion por categorias */}
            <nav className="d-flex flex-wrap justify-content-center gap-2 mb-4" aria-label="Categorias">
                <NavLink to="/productos" end className={claseBoton}>
                    <i className="bi bi-grid me-1"></i>Todos
                </NavLink>
                {categorias.map(c => (
                    <NavLink key={c.slug} to={`/productos/${c.slug}`} className={claseBoton}>
                        <i className={`bi ${c.icono} me-1`}></i>{c.nombre}
                    </NavLink>
                ))}
            </nav>

            {/* La key reinicia los filtros al cambiar de categoria */}
            <CatalogoProductos key={slug || "todos"} categoria={categoria ? categoria.nombre : "todos"} />
        </>
    );
}
