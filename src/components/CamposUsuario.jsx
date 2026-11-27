import CampoFormulario from "./CampoFormulario";
import { comunasDeRegion, regionesChile } from "../data/regiones";

// Reglas comunes a todo formulario de usuario (registro y panel)
export const REGLAS_USUARIO = {
    run: { tipo: "run" },
    nombre: { tipo: "nombre" },
    apellidos: { tipo: "apellidos" },
    correo: { tipo: "correo" },
    clave: { tipo: "clave" },
    region: { tipo: "seleccion", opciones: { mensaje: "Selecciona tu region." } },
    comuna: { tipo: "seleccion", opciones: { mensaje: "Selecciona tu comuna." } },
    direccion: { tipo: "direccion" }
};

export const USUARIO_VACIO = {
    run: "", nombre: "", apellidos: "", correo: "", clave: "", fechaNacimiento: "",
    region: "", comuna: "", direccion: ""
};

// Campos de usuario compartidos por el registro de la tienda y por los
// formularios del administrador. "formulario" es lo que entrega useFormulario
// y "despuesDeClave" permite agregar campos propios (repetir clave o rol)
export default function CamposUsuario({ formulario, prefijo, despuesDeClave = null, notaClave = "(entre 4 y 10)" }) {
    const { valores, cambiar, marcarTocado, asignar, estadoCampo } = formulario;

    const props = campo => ({
        id: `${prefijo}-${campo}`,
        name: campo,
        value: valores[campo],
        onChange: cambiar,
        onBlur: marcarTocado,
        estado: estadoCampo(campo)
    });

    // Al cambiar la region se reinicia la comuna (depende de la region)
    function cambiarRegion(evento) {
        cambiar(evento);
        asignar({ comuna: "" });
    }

    return (
        <>
            <CampoFormulario {...props("run")} etiqueta="RUN" nota="(sin puntos ni guion)" className="col-12 col-md-6"
                maxLength={9} placeholder="21456789K" />
            <CampoFormulario {...props("fechaNacimiento")} etiqueta="Fecha de nacimiento" nota="(opcional)"
                className="col-12 col-md-6" type="date" />
            <CampoFormulario {...props("nombre")} etiqueta="Nombre" nota="(max 50)" className="col-12 col-md-6"
                maxLength={50} placeholder="Ej: Luis Felipe" />
            <CampoFormulario {...props("apellidos")} etiqueta="Apellidos" nota="(max 100)" className="col-12 col-md-6"
                maxLength={100} placeholder="Ej: Mallada Rojas" />
            <CampoFormulario {...props("correo")} etiqueta="Correo electronico"
                nota="(@duoc.cl, @profesor.duoc.cl o @gmail.com)" className="col-12" maxLength={100} placeholder="nombre@duoc.cl" />
            <CampoFormulario {...props("clave")} etiqueta="Contraseña" nota={notaClave} className="col-12 col-md-6"
                type="password" maxLength={10} placeholder="Entre 4 y 10 caracteres" />
            {despuesDeClave}
            <CampoFormulario {...props("region")} onChange={cambiarRegion} como="select" etiqueta="Region"
                className="col-12 col-md-6">
                <option value="">Selecciona tu region</option>
                {regionesChile.map(region => <option key={region.nombre} value={region.nombre}>{region.nombre}</option>)}
            </CampoFormulario>
            <CampoFormulario {...props("comuna")} como="select" etiqueta="Comuna" className="col-12 col-md-6">
                <option value="">Selecciona tu comuna</option>
                {comunasDeRegion(valores.region).map(comuna => <option key={comuna} value={comuna}>{comuna}</option>)}
            </CampoFormulario>
            <CampoFormulario {...props("direccion")} etiqueta="Direccion" nota="(max 300)" className="col-12"
                maxLength={300} placeholder="Calle, numero, departamento" />
        </>
    );
}
