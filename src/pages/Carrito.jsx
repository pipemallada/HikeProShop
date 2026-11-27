import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";
import { useProductos } from "../context/ProductosContext";
import EstadoCarga from "../components/EstadoCarga";
import ImagenProducto from "../components/ImagenProducto";
import Mensaje from "../components/Mensaje";
import { formatearPrecio } from "../utils/formato";

const pesos = valor => "$" + valor.toLocaleString("es-CL");

export default function Carrito() {
    const { lineas, cupon, totales, cambiarCantidad, quitar, vaciar, aplicarCupon, quitarCupon, finalizarCompra } = useCarrito();
    const { usuarioActivo } = useAuth();
    const { cargando, error, recargar } = useProductos();
    const navigate = useNavigate();
    const [codigo, setCodigo] = useState("");
    const [avisoCupon, setAvisoCupon] = useState(null);
    const [compra, setCompra] = useState(null);
    const [pagando, setPagando] = useState(false);

    async function enviarCupon(evento) {
        evento.preventDefault();
        setAvisoCupon(await aplicarCupon(codigo));
    }

    function sacarCupon() {
        quitarCupon();
        setCodigo("");
        setAvisoCupon(null);
    }

    // Pagar requiere tener la sesion iniciada
    async function pagar() {
        if (lineas.length === 0) {
            setCompra({ ok: false, mensaje: "Tu carrito está vacío, agrega productos antes de pagar." });
            return;
        }
        if (!usuarioActivo) {
            navigate("/login", { state: { desde: "/carrito", aviso: "Debes iniciar sesion para completar tu compra." } });
            return;
        }
        setPagando(true);
        const resultado = await finalizarCompra();
        setPagando(false);
        if (!resultado.ok) {
            setCompra(resultado);
            return;
        }
        setAvisoCupon(null);
        setCodigo("");
        setCompra({ ok: true, mensaje: `¡Gracias por tu compra, ${usuarioActivo.nombre}! Tu boleta N° ${resultado.boleta.id} por ${pesos(resultado.total)} fue registrada.` });
    }

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />;

    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold mb-0"><i className="bi bi-cart3 me-3"></i>Mi carrito de compras</h1>
            </section>

            <Mensaje resultado={compra} className="mb-4" />

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="tabla-carrito table-responsive">
                        <table className="table align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Precio</th>
                                    <th className="text-center">Cantidad</th>
                                    <th>Subtotal</th>
                                    <th className="text-center">Quitar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {lineas.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-4">
                                            Tu carrito está vacío. <Link to="/productos" className="fw-bold">Ir al catálogo</Link>
                                        </td>
                                    </tr>
                                ) : lineas.map(linea => (
                                    <tr key={linea.id}>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="mini-imagen"><ImagenProducto src={linea.imagen} alt={linea.nombre} /></div>
                                                <div>
                                                    <Link to={`/producto/${linea.id}`} className="fw-semibold d-block text-reset text-decoration-none">
                                                        {linea.nombre}
                                                    </Link>
                                                    <small>{linea.tipo}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{formatearPrecio(linea.precio)}</td>
                                        <td className="text-center">
                                            <div className="btn-group btn-group-sm" role="group" aria-label={`Cantidad de ${linea.nombre}`}>
                                                <button className="btn btn-hike-claro" onClick={() => cambiarCantidad(linea.id, -1)}
                                                    aria-label="Restar una unidad">-</button>
                                                <span className="btn btn-light disabled px-3 fw-bold">{linea.cantidad}</span>
                                                <button className="btn btn-hike-claro" onClick={() => cambiarCantidad(linea.id, 1)}
                                                    disabled={linea.cantidad >= linea.stock} aria-label="Sumar una unidad">+</button>
                                            </div>
                                        </td>
                                        <td className="fw-bold">{pesos(linea.subtotal)}</td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => quitar(linea.id)}
                                                aria-label={`Quitar ${linea.nombre}`}>
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="caja-vidrio p-4">
                        <h2 className="h4 fw-bold mb-4">Resumen de compra</h2>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span>Subtotal:</span>
                            <span data-testid="subtotal">{pesos(totales.subtotal)}</span>
                        </div>

                        {cupon && totales.subtotal > 0 && (
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span>Descuento <span className="badge badge-hike">{cupon.codigo} ({cupon.descuento}%)</span></span>
                                <span className="text-success fw-bold" data-testid="descuento">-{pesos(totales.descuento)}</span>
                            </div>
                        )}

                        <hr />

                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <span className="fs-5 fw-bold">TOTAL:</span>
                            <span className="fs-4 precio-producto" data-testid="total">{pesos(totales.total)}</span>
                        </div>

                        <form className="mb-3" onSubmit={enviarCupon}>
                            <label htmlFor="cupon" className="form-label">Tienes un cupon?</label>
                            <div className="input-group">
                                <input type="text" id="cupon" className="form-control" placeholder="Codigo de descuento"
                                    value={codigo} onChange={evento => setCodigo(evento.target.value)} />
                                <button className="btn btn-hike-claro" type="submit">Aplicar</button>
                            </div>
                            <Mensaje resultado={avisoCupon} className="mt-2" />
                            {cupon && (
                                <button type="button" className="btn btn-link btn-sm p-0 mt-1" onClick={sacarCupon}>Quitar cupon</button>
                            )}
                        </form>

                        <button className="btn btn-hike w-100 py-2 mb-2" onClick={pagar} disabled={pagando}>
                            <i className="bi bi-credit-card me-1"></i> {pagando ? "Procesando pago..." : "PAGAR"}
                        </button>
                        <button className="btn btn-outline-danger w-100 py-2" onClick={() => { vaciar(); sacarCupon(); }}>
                            <i className="bi bi-trash me-1"></i> Vaciar carrito
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
