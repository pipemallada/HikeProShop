import { Link, useParams } from "react-router-dom";
import { useProductos } from "../context/ProductosContext";
import EstadoCarga from "../components/EstadoCarga";
import ImagenProducto from "../components/ImagenProducto";
import BotonAgregar from "../components/BotonAgregar";
import { formatearPrecio } from "../utils/formato";

export default function ProductoDetalle() {
    const { id } = useParams();
    const { obtenerProducto, cargando, error, recargar } = useProductos();
    const producto = obtenerProducto(id);

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />;

    if (!producto) {
        return (
            <div className="caja-vidrio text-center p-5">
                <i className="bi bi-box-seam fs-1"></i>
                <p className="mt-3 fw-bold">El producto que buscas no existe.</p>
                <Link to="/productos" className="btn btn-hike">Ir al catalogo</Link>
            </div>
        );
    }

    const stockCritico = producto.stock <= producto.stockCritico;

    return (
        <div className="row g-4">
            <div className="col-12 col-lg-5">
                <div className="caja-vidrio p-3">
                    <div className="caja-imagen-grande">
                        <ImagenProducto src={producto.imagen} alt={producto.nombre} />
                    </div>
                </div>
            </div>
            <div className="col-12 col-lg-7">
                <div className="caja-vidrio p-4 h-100">
                    <div className="mb-2 d-flex flex-wrap gap-1">
                        <span className="badge badge-hike">{producto.categoria}</span>
                        <span className="badge badge-tipo">{producto.tipo}</span>
                    </div>
                    <h1 className="fw-bold">{producto.nombre}</h1>
                    <p className="mb-1">Codigo: <strong>{producto.codigo}</strong></p>
                    <p className="mb-1">Stock disponible: <strong>{producto.stock}</strong> unidades</p>
                    {stockCritico && producto.stock > 0 && (
                        <p className="aviso-stock"><i className="bi bi-exclamation-triangle me-1"></i>Ultimas unidades disponibles</p>
                    )}
                    <p className="fs-2 precio-producto my-3">{formatearPrecio(producto.precio)}</p>

                    <h2 className="h5 fw-bold">Descripcion</h2>
                    <p>{producto.descripcion || "Este producto todavia no tiene descripcion."}</p>

                    <h2 className="h5 fw-bold mt-4">Caracteristicas</h2>
                    <ul>
                        <li>Categoria: {producto.categoria}</li>
                        <li>Tipo: {producto.tipo}</li>
                        <li>Garantia oficial de 12 meses</li>
                        <li>Envio a todo Chile en 48 horas habiles</li>
                    </ul>

                    <BotonAgregar producto={producto} className="mt-3" />
                    <Link to="/productos" className="btn btn-hike-claro w-100 py-2 mt-2">
                        <i className="bi bi-arrow-left me-1"></i> Volver al catalogo
                    </Link>
                </div>
            </div>
        </div>
    );
}
