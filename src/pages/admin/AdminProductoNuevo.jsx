import { useProductos } from "../../context/ProductosContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import FormularioProducto from "../../components/admin/FormularioProducto";

// CREATE del CRUD de productos
export default function AdminProductoNuevo() {
    const { crearProducto } = useProductos();

    return (
        <>
            <EncabezadoAdmin titulo="Nuevo producto" descripcion="Completa los datos para agregar un producto al catalogo." />
            <FormularioProducto onGuardar={crearProducto} textoBoton="Guardar producto" limpiarAlGuardar />
        </>
    );
}
