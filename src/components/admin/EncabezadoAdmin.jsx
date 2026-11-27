import { Link } from "react-router-dom";

// Titulo de cada vista del panel, con un boton de accion opcional
export default function EncabezadoAdmin({ titulo, descripcion, accion }) {
    return (
        <section className="caja-vidrio p-4 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
                <h1 className="fw-bold mb-0">{titulo}</h1>
                {descripcion && <p className="mb-0">{descripcion}</p>}
            </div>
            {accion && (
                <Link to={accion.ruta} className="btn btn-hike">
                    <i className={`bi ${accion.icono || "bi-plus-lg"} me-1`}></i>{accion.texto}
                </Link>
            )}
        </section>
    );
}
