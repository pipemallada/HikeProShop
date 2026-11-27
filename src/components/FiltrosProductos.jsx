import { rangosPrecio } from "../data/productos";

// Barra de filtros controlada: el estado vive en el componente padre,
// que lo recibe/actualiza mediante props (filtros y onCambiar)
export default function FiltrosProductos({ filtros, tipos, cantidad, onCambiar, onLimpiar }) {
    const cambiar = evento => onCambiar(evento.target.name, evento.target.value);

    return (
        <div className="barra-filtros">
            <div className="row g-3 align-items-end">

                <div className="col-12 col-md-6 col-lg-4">
                    <label htmlFor="filtro-texto" className="form-label">Buscar producto</label>
                    <input id="filtro-texto" name="texto" className="form-control" type="search"
                        placeholder="Ej: carpa, Salomon, termo..." value={filtros.texto} onChange={cambiar} />
                </div>

                <div className="col-12 col-md-6 col-lg-2">
                    <label htmlFor="filtro-tipo" className="form-label">Tipo</label>
                    <select id="filtro-tipo" name="tipo" className="form-select" value={filtros.tipo} onChange={cambiar}>
                        <option value="todos">Todos</option>
                        {tipos.map(tipo => <option key={tipo} value={tipo}>{tipo}</option>)}
                    </select>
                </div>

                <div className="col-12 col-md-4 col-lg-2">
                    <label htmlFor="filtro-precio" className="form-label">Rango de precio</label>
                    <select id="filtro-precio" name="precio" className="form-select" value={filtros.precio} onChange={cambiar}>
                        <option value="todos">Todos los precios</option>
                        {rangosPrecio.map(rango => <option key={rango.valor} value={rango.valor}>{rango.texto}</option>)}
                    </select>
                </div>

                <div className="col-8 col-md-6 col-lg-3">
                    <label htmlFor="filtro-orden" className="form-label">Ordenar por</label>
                    <select id="filtro-orden" name="orden" className="form-select" value={filtros.orden} onChange={cambiar}>
                        <option value="default">Sin orden</option>
                        <option value="az">Nombre de A a Z</option>
                        <option value="za">Nombre de Z a A</option>
                        <option value="menor">Precio de menor a mayor</option>
                        <option value="mayor">Precio de mayor a menor</option>
                    </select>
                </div>

                <div className="col-4 col-md-2 col-lg-1">
                    <button type="button" className="btn btn-hike-claro w-100" onClick={onLimpiar} title="Limpiar filtros"
                        aria-label="Limpiar filtros">
                        <i className="bi bi-arrow-counterclockwise"></i>
                    </button>
                </div>

            </div>
            <p className="mb-0 mt-3 fw-bold" data-testid="contador-resultados">{cantidad} producto(s) encontrado(s)</p>
        </div>
    );
}
