import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import EstadoCarga from "../../components/EstadoCarga";
import * as api from "../../services/api";
import { formatearFecha, formatearPrecio } from "../../utils/formato";

// Lista de boletas (ordenes de compra): Administrador y Vendedor
export default function AdminBoletas() {
    const [boletas, setBoletas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const cargar = useCallback(async () => {
        setCargando(true);
        setError(null);
        try {
            setBoletas(await api.listarBoletas());
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        cargar();
    }, [cargar]);

    return (
        <>
            <EncabezadoAdmin titulo="Boletas" descripcion="Compras registradas en la tienda, de la mas reciente a la mas antigua." />
            <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} />

            {!cargando && !error && (
                <section className="tabla-carrito table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                            <tr>
                                <th>N°</th>
                                <th>Fecha</th>
                                <th>Cliente</th>
                                <th className="text-center">Productos</th>
                                <th>Cupon</th>
                                <th>Total</th>
                                <th className="text-center">Detalle</th>
                            </tr>
                        </thead>
                        <tbody>
                            {boletas.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-4">Todavia no hay boletas.</td></tr>
                            ) : boletas.map(boleta => (
                                <tr key={boleta.id}>
                                    <td className="fw-bold">{boleta.id}</td>
                                    <td>{formatearFecha(boleta.fecha)}</td>
                                    <td>{boleta.usuario.nombre} {boleta.usuario.apellidos}<small className="d-block">{boleta.usuario.correo}</small></td>
                                    <td className="text-center">{boleta.detalles.reduce((suma, d) => suma + d.cantidad, 0)}</td>
                                    <td>{boleta.cupon ? <span className="badge badge-hike">{boleta.cupon}</span> : "-"}</td>
                                    <td className="fw-bold">{formatearPrecio(boleta.total)}</td>
                                    <td className="text-center">
                                        <Link to={`/admin/boletas/${boleta.id}`} className="btn btn-sm btn-hike-claro"
                                            aria-label={`Ver boleta ${boleta.id}`}>
                                            <i className="bi bi-eye"></i>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            )}
        </>
    );
}
