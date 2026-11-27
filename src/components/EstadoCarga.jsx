// Muestra que los datos se estan pidiendo al backend, o el error si fallo
export default function EstadoCarga({ cargando, error, onReintentar }) {
    if (cargando) {
        return (
            <div className="caja-vidrio text-center p-5" role="status">
                <div className="spinner-border" aria-hidden="true"></div>
                <p className="mt-3 mb-0 fw-bold">Cargando...</p>
            </div>
        );
    }
    if (!error) return null;
    return (
        <div className="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2" role="alert">
            <span><i className="bi bi-exclamation-triangle me-2"></i>{error}</span>
            {onReintentar && <button type="button" className="btn btn-sm btn-outline-danger" onClick={onReintentar}>Reintentar</button>}
        </div>
    );
}
