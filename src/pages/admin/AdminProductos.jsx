import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useProductos } from "../../context/ProductosContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import EstadoCarga from "../../components/EstadoCarga";
import ImagenProducto from "../../components/ImagenProducto";
import Mensaje from "../../components/Mensaje";
import { formatearPrecio } from "../../utils/formato";

// READ + DELETE del CRUD de productos. El Vendedor solo ve la lista y el detalle
export default function AdminProductos() {
    const { productos, cargando, error, recargar, eliminarProducto } = useProductos();
    const { esAdmin } = useAuth();
    const [resultado, setResultado] = useState(null);

    async function eliminar(producto) {
        if (!window.confirm(`Seguro que quieres eliminar "${producto.nombre}"?`)) return;
        const respuesta = await eliminarProducto(producto.id);
        setResultado({ ...respuesta, mensaje: respuesta.ok ? `Producto "${producto.nombre}" eliminado.` : respuesta.mensaje });
    }

    return (
        <>
            <EncabezadoAdmin titulo="Listado de productos" descripcion="Todos los productos disponibles en la tienda."
                accion={esAdmin ? { ruta: "/admin/productos/nuevo", texto: "Nuevo producto" } : null} />

            <Mensaje resultado={resultado} className="mb-3" />
            <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />

            {!cargando && !error && (
                <section className="tabla-carrito table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Codigo</th>
                                <th>Nombre</th>
                                <th>Categoria</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Critico</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos.map(producto => {
                                const critico = producto.stock <= producto.stockCritico;
                                return (
                                    <tr key={producto.id}>
                                        <td><div className="mini-imagen"><ImagenProducto src={producto.imagen} alt={producto.nombre} /></div></td>
                                        <td>{producto.codigo}</td>
                                        <td>{producto.nombre}</td>
                                        <td>{producto.categoria}</td>
                                        <td>{formatearPrecio(producto.precio)}</td>
                                        <td className={critico ? "aviso-stock" : ""}>
                                            {producto.stock} {critico && <i className="bi bi-exclamation-triangle" title="Stock critico"></i>}
                                        </td>
                                        <td>{producto.stockCritico}</td>
                                        <td className="text-center text-nowrap">
                                            <Link to={`/admin/productos/${producto.id}`} className="btn btn-sm btn-hike-claro me-1"
                                                title="Ver detalle" aria-label={`Ver ${producto.nombre}`}>
                                                <i className="bi bi-eye"></i>
                                            </Link>
                                            {esAdmin && (
                                                <>
                                                    <Link to={`/admin/productos/editar/${producto.id}`} className="btn btn-sm btn-hike-claro me-1"
                                                        title="Editar producto" aria-label={`Editar ${producto.nombre}`}>
                                                        <i className="bi bi-pencil"></i>
                                                    </Link>
                                                    <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(producto)}
                                                        title="Eliminar producto" aria-label={`Eliminar ${producto.nombre}`}>
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </section>
            )}
        </>
    );
}
