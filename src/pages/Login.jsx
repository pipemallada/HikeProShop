import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CampoFormulario from "../components/CampoFormulario";
import CamposUsuario, { REGLAS_USUARIO, USUARIO_VACIO } from "../components/CamposUsuario";
import Mensaje from "../components/Mensaje";
import { useFormulario } from "../hooks/useFormulario";

const REGLAS_LOGIN = { correo: { tipo: "correo" }, clave: { tipo: "clave" } };

const REGLAS_REGISTRO = {
    ...REGLAS_USUARIO,
    clave2: { tipo: "clave2", opciones: valores => ({ original: valores.clave }) }
};

const ERROR_FORMULARIO = { ok: false, mensaje: "Revisa los campos marcados en rojo antes de continuar." };

// ------------------------------------------------------------
// Inicio de sesion
// ------------------------------------------------------------
function FormularioLogin({ alEntrar, onIrARegistro }) {
    const { login } = useAuth();
    const formulario = useFormulario({ correo: "", clave: "" }, REGLAS_LOGIN);
    const { valores, cambiar, marcarTocado, estadoCampo } = formulario;
    const [resultado, setResultado] = useState(null);
    const [enviando, setEnviando] = useState(false);

    async function enviar(evento) {
        evento.preventDefault();
        if (!formulario.validarTodo()) return setResultado(ERROR_FORMULARIO);

        setEnviando(true);
        const respuesta = await login(valores.correo, valores.clave);
        setEnviando(false);
        setResultado(respuesta);
        if (respuesta.ok) alEntrar(respuesta.usuario);
    }

    return (
        <form onSubmit={enviar} noValidate aria-label="Iniciar sesion">
            <CampoFormulario id="login-correo" name="correo" etiqueta="Correo electronico"
                nota="(@duoc.cl, @profesor.duoc.cl o @gmail.com)" className="mb-3" maxLength={100}
                placeholder="nombre@duoc.cl" value={valores.correo} onChange={cambiar} onBlur={marcarTocado}
                estado={estadoCampo("correo")} />
            <CampoFormulario id="login-clave" name="clave" etiqueta="Contraseña" nota="(entre 4 y 10 caracteres)"
                className="mb-3" type="password" maxLength={10} placeholder="Entre 4 y 10 caracteres"
                value={valores.clave} onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("clave")} />

            <button type="submit" className="btn btn-hike w-100 py-2" disabled={enviando}>
                <i className="bi bi-box-arrow-in-right me-1"></i> {enviando ? "Entrando..." : "Entrar"}
            </button>
            <Mensaje resultado={resultado} />

            <p className="text-center mt-3 mb-0">
                Todavia no tienes cuenta?{" "}
                <button type="button" className="btn btn-link p-0 fw-bold align-baseline" onClick={onIrARegistro}>
                    Registrate aqui
                </button>
            </p>
        </form>
    );
}

// ------------------------------------------------------------
// Registro de un cliente nuevo
// ------------------------------------------------------------
function FormularioRegistro() {
    const { registrar } = useAuth();
    const formulario = useFormulario({ ...USUARIO_VACIO, clave2: "", terminos: false }, REGLAS_REGISTRO);
    const { valores, cambiar, marcarTocado, estadoCampo } = formulario;
    const [resultado, setResultado] = useState(null);
    const [enviando, setEnviando] = useState(false);

    async function enviar(evento) {
        evento.preventDefault();
        if (!formulario.validarTodo()) return setResultado(ERROR_FORMULARIO);
        if (!valores.terminos) return setResultado({ ok: false, mensaje: "Debes aceptar los terminos y condiciones." });

        setEnviando(true);
        const respuesta = await registrar(valores);
        setEnviando(false);
        setResultado(respuesta);
        if (respuesta.ok) formulario.reiniciar();
    }

    const campoClave2 = (
        <CampoFormulario id="registro-clave2" name="clave2" etiqueta="Repetir contraseña" className="col-12 col-md-6"
            type="password" maxLength={10} placeholder="Repite tu contraseña" value={valores.clave2}
            onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("clave2")} />
    );

    return (
        <form onSubmit={enviar} noValidate aria-label="Crear cuenta">
            <div className="row g-3">
                <CamposUsuario formulario={formulario} prefijo="registro" despuesDeClave={campoClave2} />

                <div className="col-12">
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="registro-terminos" name="terminos"
                            checked={valores.terminos} onChange={cambiar} />
                        <label className="form-check-label" htmlFor="registro-terminos">
                            Acepto los terminos y condiciones de HikeShop.
                        </label>
                    </div>
                </div>

                <div className="col-12">
                    <button type="submit" className="btn btn-hike w-100 py-2" disabled={enviando}>
                        <i className="bi bi-person-plus me-1"></i> {enviando ? "Creando cuenta..." : "Crear mi cuenta"}
                    </button>
                </div>
            </div>
            <Mensaje resultado={resultado} />
        </form>
    );
}

// ------------------------------------------------------------
// Pagina con pestañas Iniciar sesion / Crear cuenta
// ------------------------------------------------------------
export default function Login() {
    const [pestana, setPestana] = useState("login");
    const navigate = useNavigate();
    const { state } = useLocation();

    // El personal entra al panel; un cliente vuelve a donde estaba (ej: el carrito)
    function alEntrar(usuario) {
        if (usuario.tipo === "Administrador" || usuario.tipo === "Vendedor") {
            navigate(state && state.desde && state.desde.startsWith("/admin") ? state.desde : "/admin");
        } else {
            navigate(state && state.desde && !state.desde.startsWith("/admin") ? state.desde : "/");
        }
    }

    const pestanaBoton = (id, icono, texto) => (
        <li className="nav-item" role="presentation">
            <button type="button" role="tab" aria-selected={pestana === id}
                className={`nav-link${pestana === id ? " active" : ""}`} onClick={() => setPestana(id)}>
                <i className={`bi ${icono} me-1`}></i> {texto}
            </button>
        </li>
    );

    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold"><i className="bi bi-person-circle me-3"></i>Mi cuenta HikeShop</h1>
                <p className="mb-0">Inicia sesion para comprar mas rapido o crea tu cuenta.</p>
            </section>

            <div className="row justify-content-center">
                <div className="col-12 col-lg-9">
                    <div className="caja-sesion">
                        <ul className="nav nav-pills nav-sesion justify-content-center mb-4" role="tablist">
                            {pestanaBoton("login", "bi-box-arrow-in-right", "Iniciar sesion")}
                            {pestanaBoton("registro", "bi-person-plus", "Crear cuenta")}
                        </ul>

                        {pestana === "login"
                            ? <FormularioLogin alEntrar={alEntrar} onIrARegistro={() => setPestana("registro")} />
                            : <FormularioRegistro />}
                    </div>
                </div>
            </div>
        </>
    );
}
