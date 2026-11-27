import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import EstadoCarga from "../../components/EstadoCarga";
import * as api from "../../services/api";
import { formatearFecha, formatearPrecio } from "../../utils/formato";

// Detalle de una boleta: cliente, productos comprados y totales
export default function AdminBoletaDetalle() {
    const { id } = useParams();
    const [boleta, setBoleta] = useState(null);
    const [error, setError] = useState(null);

    const cargar = useCallback(async () => {
        setError(null);
        try {
            setBoleta(await api.obtenerBoleta(id));
        } catch (e) {
            setError(e.message);
        }
    }, [id]);

    useEffect(() => {
        cargar();
    }, [cargar]);

    if (!boleta) return <EstadoCarga cargando={!error} error={error} onReintentar={cargar} />;

    const { usuario } = boleta;

    return (
        <>
            <EncabezadoAdmin titulo={`Boleta N° ${boleta.id}`} descripcion={`Emitida el ${formatearFecha(boleta.fecha)}`} />

            <div className="row g-4">
                <div className="col-12 col-lg-4">
                    <div className="caja-vidrio p-4 h-100">
                        <h2 className="h5 fw-bold">Cliente</h2>
                        <p className="mb-1">{usuario.nombre} {usuario.apellidos}</p>
                        <p className="mb-1">RUN: {usuario.run}</p>
                        <p className="mb-1">{usuario.correo}</p>
                        <p className="mb-0">{usuario.direccion}, {usuario.comuna}</p>
                    </div>
                </div>
                <div className="col-12 col-lg-8">
                    <section className="tabla-carrito table-responsive">
                        <table className="table align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th className="text-center">Cantidad</th>
                                    <th>Precio unitario</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {boleta.detalles.map(detalle => (
                                    <tr key={detalle.id}>
                                        <td>{detalle.producto.nombre}<small className="d-block">{detalle.producto.codigo}</small></td>
                                        <td className="text-center">{detalle.cantidad}</td>
                                        <td>{formatearPrecio(detalle.precioUnitario)}</td>
                                        <td className="fw-bold">{formatearPrecio(detalle.subtotal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                    <div className="caja-vidrio p-4 mt-4">
                        <div className="d-flex justify-content-between"><span>Subtotal</span><span>{formatearPrecio(boleta.subtotal)}</span></div>
                        {boleta.cupon && (
                            <div className="d-flex justify-content-between text-success">
                                <span>Descuento (cupon {boleta.cupon})</span><span>-{formatearPrecio(boleta.descuento)}</span>
                            </div>
                        )}
                        <hr />
                        <div className="d-flex justify-content-between fs-5 fw-bold">
                            <span>Total</span><span data-testid="total-boleta">{formatearPrecio(boleta.total)}</span>
                        </div>
                    </div>

                    <Link to="/admin/boletas" className="btn btn-hike-claro mt-3">
                        <i className="bi bi-arrow-left me-1"></i> Volver a las boletas
                    </Link>
                </div>
            </div>
        </>
    );
}
