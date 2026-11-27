import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EncabezadoAdmin from "../../components/admin/EncabezadoAdmin";
import Mensaje from "../../components/Mensaje";

export default function AdminUsuarios() {
    const { usuarios, esAdmin, eliminarUsuario } = useAuth();
    const [resultado, setResultado] = useState(null);

    function eliminar(usuario) {
        if (!window.confirm(`Seguro que quieres eliminar a "${usuario.nombre}"?`)) return;
        setResultado(eliminarUsuario(usuario.run));
    }

    return (
        <>
            <EncabezadoAdmin titulo="Listado de usuarios" descripcion="Todas las cuentas registradas en la tienda."
                accion={esAdmin ? { ruta: "/admin/usuarios/nuevo", texto: "Nuevo usuario", icono: "bi-person-plus" } : null} />

            <Mensaje resultado={resultado} className="mb-3" />

            <section className="tabla-carrito table-responsive">
                <table className="table align-middle mb-0">
                    <thead>
                        <tr>
                            <th>RUN</th>
                            <th>Nombre</th>
                            <th>Apellidos</th>
                            <th>Correo</th>
                            <th>Tipo</th>
                            <th>Comuna</th>
                            {esAdmin && <th className="text-center">Acciones</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(usuario => (
                            <tr key={usuario.run}>
                                <td>{usuario.run}</td>
                                <td>{usuario.nombre}</td>
                                <td>{usuario.apellidos}</td>
                                <td>{usuario.correo}</td>
                                <td><span className="badge badge-hike">{usuario.tipo}</span></td>
                                <td>{usuario.comuna}</td>
                                {esAdmin && (
                                    <td className="text-center">
                                        <Link to={`/admin/usuarios/editar/${usuario.run}`} className="btn btn-sm btn-hike-claro me-1"
                                            title="Editar usuario" aria-label={`Editar ${usuario.nombre}`}>
                                            <i className="bi bi-pencil"></i>
                                        </Link>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(usuario)}
                                            title="Eliminar usuario" aria-label={`Eliminar ${usuario.nombre}`}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </>
    );
}
