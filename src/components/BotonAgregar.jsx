import { useEffect, useState } from "react";
import { useCarrito } from "../context/CarritoContext";

// Boton "Agregar al carrito" con su propio estado: muestra "Agregado"
// por un momento o el motivo por el que no se pudo agregar (sin stock)
export default function BotonAgregar({ producto, className = "" }) {
    const { agregar } = useCarrito();
    const [resultado, setResultado] = useState(null);

    useEffect(() => {
        if (!resultado) return undefined;
        const temporizador = setTimeout(() => setResultado(null), 2000);
        return () => clearTimeout(temporizador);
    }, [resultado]);

    if (producto.stock <= 0) {
        return (
            <button className={`btn btn-hike w-100 ${className}`} disabled>
                <i className="bi bi-x-circle me-1"></i> Agotado
            </button>
        );
    }

    const agregado = resultado && resultado.ok;

    return (
        <div className={className}>
            <button className="btn btn-hike w-100" onClick={() => setResultado(agregar(producto))}>
                <i className={`bi ${agregado ? "bi-check2-circle" : "bi-cart-plus"} me-1`}></i>
                {agregado ? " Agregado" : " Agregar al carrito"}
            </button>
            {resultado && !resultado.ok && (
                <small className="ayuda-campo text-center" role="alert">{resultado.mensaje}</small>
            )}
        </div>
    );
}
