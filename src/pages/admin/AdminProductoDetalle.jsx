import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useProductos } from "../../context/ProductosContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import EstadoCarga from "../../components/EstadoCarga";
import ImagenProducto from "../../components/ImagenProducto";
import { formatearPrecio } from "../../utils/formato";

// Detalle de un producto dentro del panel (Administrador y Vendedor)
export default function AdminProductoDetalle() {
    const { id } = useParams();
    const { esAdmin } = useAuth();
    const { obtenerProducto, cargando, error, recargar } = useProductos();
    const producto = obtenerProducto(id);

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />;
    if (!producto) return <p className="aviso-stock">El producto que buscas no existe.</p>;

    const datos = [
        ["Codigo", producto.codigo],
        ["Categoria", producto.categoria],
        ["Tipo", producto.tipo],
        ["Precio", formatearPrecio(producto.precio)],
        ["Stock", `${producto.stock} unidades`],
        ["Stock critico", producto.stockCritico]
    ];

    return (
        <>
            <EncabezadoAdmin titulo={producto.nombre} descripcion="Detalle del producto."
                accion={esAdmin ? { ruta: `/admin/productos/editar/${producto.id}`, texto: "Editar", icono: "bi-pencil" } : null} />

            <div className="row g-4">
                <div className="col-12 col-md-5">
                    <div className="caja-vidrio p-3">
                        <div className="caja-imagen-grande"><ImagenProducto src={producto.imagen} alt={producto.nombre} /></div>
                    </div>
                </div>
                <div className="col-12 col-md-7">
                    <div className="caja-vidrio p-4 h-100">
                        <dl className="row mb-3">
                            {datos.map(([nombre, valor]) => (
                                <div className="col-6 mb-2" key={nombre}>
                                    <dt>{nombre}</dt>
                                    <dd className="mb-0">{valor}</dd>
                                </div>
                            ))}
                        </dl>
                        {producto.stock <= producto.stockCritico && (
                            <p className="aviso-stock"><i className="bi bi-exclamation-triangle me-1"></i>Producto en stock critico</p>
                        )}
                        <h2 className="h5 fw-bold">Descripcion</h2>
                        <p>{producto.descripcion || "Sin descripcion."}</p>
                        <Link to="/admin/productos" className="btn btn-hike-claro">
                            <i className="bi bi-arrow-left me-1"></i> Volver al listado
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
