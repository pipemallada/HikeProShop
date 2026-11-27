import { Link } from "react-router-dom";

export default function NoEncontrado() {
    return (
        <section className="caja-vidrio text-center p-5">
            <i className="bi bi-signpost-split fs-1"></i>
            <h1 className="fw-bold mt-3">Te saliste del sendero</h1>
            <p>La pagina que buscas no existe.</p>
            <Link to="/" className="btn btn-hike">Volver al inicio</Link>
        </section>
    );
}
