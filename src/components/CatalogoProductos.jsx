import { useState } from "react";
import { useProductos } from "../context/ProductosContext";
import EstadoCarga from "./EstadoCarga";
import { FILTROS_INICIALES, filtrarProductos, obtenerTipos, productosDeCategoria } from "../utils/filtros";
import FiltrosProductos from "./FiltrosProductos";
import TarjetaProducto from "./TarjetaProducto";

// Grilla de productos. Props:
//  - categoria: "todos" o el nombre de una categoria
//  - limite: cuantos mostrar (el home muestra solo algunos)
//  - conFiltros: si se muestra la barra de filtros
export default function CatalogoProductos({ categoria = "todos", limite = 0, conFiltros = true }) {
    const { productos, cargando, error, recargar } = useProductos();
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);

    const deLaCategoria = productosDeCategoria(productos, categoria);
    const filtrados = filtrarProductos(deLaCategoria, filtros);
    const visibles = limite > 0 ? filtrados.slice(0, limite) : filtrados;

    const cambiarFiltro = (campo, valor) => setFiltros(actuales => ({ ...actuales, [campo]: valor }));

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} onReintentar={recargar} />;

    return (
        <>
            {conFiltros && (
                <FiltrosProductos filtros={filtros} tipos={obtenerTipos(deLaCategoria)} cantidad={filtrados.length}
                    onCambiar={cambiarFiltro} onLimpiar={() => setFiltros(FILTROS_INICIALES)} />
            )}

            <div className="row">
                {visibles.length === 0 ? (
                    <div className="col-12">
                        <div className="caja-vidrio text-center p-5">
                            <i className="bi bi-search fs-1"></i>
                            <p className="mt-3 mb-0 fw-bold">No encontramos productos con esos filtros.</p>
                        </div>
                    </div>
                ) : (
                    visibles.map(producto => <TarjetaProducto key={producto.id} producto={producto} />)
                )}
            </div>
        </>
    );
}
