import { useState } from "react";
import CampoFormulario from "../CampoFormulario";
import CamposUsuario, { REGLAS_USUARIO, USUARIO_VACIO } from "../CamposUsuario";
import Mensaje from "../Mensaje";
import { ROLES } from "../../context/AuthContext";
import { useFormulario } from "../../hooks/useFormulario";

const REGLAS = {
    ...REGLAS_USUARIO,
    tipo: { tipo: "seleccion", opciones: { mensaje: "Selecciona el tipo de usuario." } }
};

export const USUARIO_ADMIN_VACIO = { ...USUARIO_VACIO, tipo: "" };

// Formulario del panel para crear o editar usuarios (incluye el rol)
export default function FormularioUsuario({ inicial = USUARIO_ADMIN_VACIO, onGuardar, textoBoton, limpiarAlGuardar = false }) {
    const formulario = useFormulario(inicial, REGLAS);
    const { valores, cambiar, marcarTocado, estadoCampo } = formulario;
    const [resultado, setResultado] = useState(null);

    function enviar(evento) {
        evento.preventDefault();
        if (!formulario.validarTodo()) {
            setResultado({ ok: false, mensaje: "Revisa los campos marcados en rojo antes de continuar." });
            return;
        }
        const respuesta = onGuardar(valores);
        if (!respuesta) return;
        setResultado(respuesta);
        if (respuesta.ok && limpiarAlGuardar) formulario.reiniciar(USUARIO_ADMIN_VACIO);
    }

    const campoTipo = (
        <CampoFormulario id="usuario-tipo" name="tipo" como="select" etiqueta="Tipo de usuario" className="col-12 col-md-6"
            value={valores.tipo} onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("tipo")}>
            <option value="">Selecciona el tipo</option>
            {ROLES.map(rol => <option key={rol} value={rol}>{rol}</option>)}
        </CampoFormulario>
    );

    return (
        <form className="caja-sesion" onSubmit={enviar} noValidate aria-label="Formulario de usuario">
            <div className="row g-3">
                <CamposUsuario formulario={formulario} prefijo="usuario" despuesDeClave={campoTipo} />
                <div className="col-12">
                    <button type="submit" className="btn btn-hike w-100 py-2">
                        <i className="bi bi-save me-1"></i> {textoBoton}
                    </button>
                </div>
            </div>
            <Mensaje resultado={resultado} />
        </form>
    );
}
