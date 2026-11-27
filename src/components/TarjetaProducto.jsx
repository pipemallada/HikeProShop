import { Link } from "react-router-dom";
import ImagenProducto from "./ImagenProducto";
import BotonAgregar from "./BotonAgregar";
import { formatearPrecio } from "../utils/formato";

// Tarjeta de un producto del catalogo (recibe el producto por props)
export default function TarjetaProducto({ producto }) {
    const enlace = `/producto/${producto.id}`;

    return (
        <div className="col-12 col-md-6 col-lg-3 mb-4">
            <article className="card-producto h-100 d-flex flex-column">
                <Link to={enlace} className="caja-imagen enlace-producto" aria-label={`Ver ${producto.nombre}`}>
                    <ImagenProducto src={producto.imagen} alt={producto.nombre} />
                </Link>
                <div className="card-body d-flex flex-column">
                    <div className="mb-2 d-flex flex-wrap gap-1">
                        <span className="badge badge-hike">{producto.categoria}</span>
                        <span className="badge badge-tipo">{producto.tipo}</span>
                    </div>
                    <Link to={enlace} className="enlace-producto">
                        <h2 className="h6 fw-bold">{producto.nombre}</h2>
                    </Link>
                    <p className="fs-5 precio-producto mt-auto mb-3">{formatearPrecio(producto.precio)}</p>
                    <BotonAgregar producto={producto} />
                </div>
            </article>
        </div>
    );
}
