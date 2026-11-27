import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import FormularioUsuario from "../../components/admin/FormularioUsuario";

export default function AdminUsuarioEditar() {
    const { run } = useParams();
    const navigate = useNavigate();
    const { usuarios, usuarioActivo, editarUsuario } = useAuth();
    const usuario = run ? usuarios.find(u => u.run === run) || null : null;

    function guardar(valores) {
        // Si el administrador se quita a si mismo el rol, se queda sin panel
        const esMiCuenta = usuarioActivo && usuarioActivo.run === usuario.run;
        if (esMiCuenta && valores.tipo === "Cliente" &&
            !window.confirm("Estas cambiando tu propia cuenta a Cliente y perderas el acceso al panel. Continuar?")) {
            return null;
        }
        const respuesta = editarUsuario(usuario.run, valores);
        // Si cambio el RUN, la URL debe apuntar al nuevo
        if (respuesta.ok && respuesta.usuario.run !== usuario.run) {
            navigate(`/admin/usuarios/editar/${respuesta.usuario.run}`, { replace: true });
        }
        return respuesta;
    }

    return (
        <>
            <EncabezadoAdmin titulo="Editar usuario" descripcion="Elige un usuario y modifica sus datos." />

            <div className="caja-vidrio p-4 mb-4">
                <label htmlFor="elegir-usuario" className="form-label fw-bold">Usuario a editar</label>
                <select id="elegir-usuario" className="form-select" value={usuario ? usuario.run : ""}
                    onChange={evento => navigate(evento.target.value ? `/admin/usuarios/editar/${evento.target.value}` : "/admin/usuarios/editar")}>
                    <option value="">Selecciona un usuario</option>
                    {usuarios.map(u => <option key={u.run} value={u.run}>{u.run} - {u.nombre} {u.apellidos}</option>)}
                </select>
                {run && !usuario && <p className="aviso-stock mt-2 mb-0">El usuario que buscas no existe.</p>}
            </div>

            {usuario && (
                <FormularioUsuario key={usuario.run} inicial={{ ...usuario, fechaNacimiento: usuario.fechaNacimiento || "" }}
                    onGuardar={guardar} textoBoton="Guardar cambios" />
            )}
        </>
    );
}
