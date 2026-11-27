import { useNavigate, useParams } from "react-router-dom";
import { useProductos } from "../../context/ProductosContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import FormularioProducto, { productoAFormulario } from "../../components/admin/FormularioProducto";

// UPDATE del CRUD de productos. El producto se elige en el select o
// llega en la URL desde el boton "editar" del listado
export default function AdminProductoEditar() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { productos, obtenerProducto, editarProducto } = useProductos();
    const producto = id ? obtenerProducto(id) : null;

    return (
        <>
            <EncabezadoAdmin titulo="Editar producto" descripcion="Elige un producto y modifica sus datos." />

            <div className="caja-vidrio p-4 mb-4">
                <label htmlFor="elegir-producto" className="form-label fw-bold">Producto a editar</label>
                <select id="elegir-producto" className="form-select" value={producto ? producto.id : ""}
                    onChange={evento => navigate(evento.target.value ? `/admin/productos/editar/${evento.target.value}` : "/admin/productos/editar")}>
                    <option value="">Selecciona un producto</option>
                    {productos.map(p => <option key={p.id} value={p.id}>{p.codigo} - {p.nombre}</option>)}
                </select>
                {id && !producto && <p className="aviso-stock mt-2 mb-0">El producto que buscas no existe.</p>}
            </div>

            {producto && (
                // La key reinicia el formulario al cambiar de producto
                <FormularioProducto key={producto.id} inicial={productoAFormulario(producto)}
                    onGuardar={valores => editarProducto(producto.id, valores)} textoBoton="Guardar cambios" />
            )}
        </>
    );
}
