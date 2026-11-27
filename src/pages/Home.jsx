import { Link } from "react-router-dom";
import Carrusel from "../components/Carrusel";
import CatalogoProductos from "../components/CatalogoProductos";
import { useProductos } from "../context/ProductosContext";

const BENEFICIOS = [
    { icono: "bi-truck", titulo: "Envio a todo Chile", texto: "Despacho en 48 horas habiles." },
    { icono: "bi-shield-check", titulo: "Garantia oficial", texto: "12 meses en todos los productos." },
    { icono: "bi-compass", titulo: "Asesoria de montaña", texto: "Te ayudamos a elegir el equipo para tu ruta." },
    { icono: "bi-credit-card", titulo: "Paga como quieras", texto: "Debito, credito y hasta 6 cuotas." }
];

export default function Home() {
    const { categorias } = useProductos();

    return (
        <>
            {/* 1. Portada con informacion de la tienda */}
            <section className="row mb-5">
                <div className="col-12">
                    <Carrusel />
                </div>
            </section>

            {/* 2. Categorias */}
            <section className="mb-5">
                <h2 className="titulo-seccion">Nuestras categorias</h2>
                <div className="row g-4">
                    {categorias.map(categoria => (
                        <div className="col-12 col-md-6 col-lg-3" key={categoria.slug}>
                            <Link to={`/productos/${categoria.slug}`} className="text-decoration-none">
                                <div className="card-categoria">
                                    <i className={`bi ${categoria.icono}`}></i>
                                    <h3>{categoria.nombre}</h3>
                                    <p className="mb-0">{categoria.resumen}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Productos destacados */}
            <section className="mb-4">
                <h2 className="titulo-seccion">Productos destacados</h2>
                <CatalogoProductos limite={8} conFiltros={false} />
                <div className="text-center">
                    <Link to="/productos" className="btn btn-hike px-5 py-2 fs-5 text-uppercase">Ver todos los productos</Link>
                </div>
            </section>

            {/* 4. Beneficios */}
            <section className="caja-vidrio p-4 my-5">
                <div className="row text-center g-4">
                    {BENEFICIOS.map(beneficio => (
                        <div className="col-12 col-sm-6 col-md-3" key={beneficio.titulo}>
                            <i className={`bi ${beneficio.icono} fs-1`}></i>
                            <h3 className="h5 fw-bold mt-2">{beneficio.titulo}</h3>
                            <p className="mb-0">{beneficio.texto}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
