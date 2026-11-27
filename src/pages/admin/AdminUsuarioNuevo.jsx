import { useAuth } from "../../context/AuthContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import FormularioUsuario from "../../components/admin/FormularioUsuario";

export default function AdminUsuarioNuevo() {
    const { crearUsuario } = useAuth();

    return (
        <>
            <EncabezadoAdmin titulo="Nuevo usuario" descripcion="Crea una cuenta y asigna su rol." />
            <FormularioUsuario onGuardar={crearUsuario} textoBoton="Crear usuario" limpiarAlGuardar />
        </>
    );
}
