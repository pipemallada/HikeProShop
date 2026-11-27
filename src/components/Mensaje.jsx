// Caja de mensaje de exito o error (resultado de un formulario)
export default function Mensaje({ resultado, className = "mt-3" }) {
    if (!resultado || !resultado.mensaje) return null;

    return (
        <div className={className}>
            <div className={`alert ${resultado.ok ? "alert-success" : "alert-danger"} mb-0`} role="alert">
                {resultado.mensaje}
            </div>
        </div>
    );
}
