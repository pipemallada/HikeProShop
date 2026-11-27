import { useState } from "react";
import CampoFormulario from "../components/CampoFormulario";
import Mensaje from "../components/Mensaje";
import { useFormulario } from "../hooks/useFormulario";
import { CLAVES, guardar, leer } from "../utils/storage";

const VACIO = { nombre: "", correo: "", comentario: "" };

const REGLAS = {
    nombre: { tipo: "nombre", opciones: { max: 100 } },
    correo: { tipo: "correo", opciones: { opcional: true } },
    comentario: { tipo: "comentario" }
};

const DATOS = [
    { icono: "bi-geo-alt-fill", texto: "Av. Providencia 2150, Providencia, Santiago" },
    { icono: "bi-telephone-fill", texto: "+56 9 8765 4321" },
    { icono: "bi-whatsapp", texto: "+56 9 8765 4321 (WhatsApp)" },
    { icono: "bi-envelope-fill", texto: "contacto@hikeshop.cl" },
    { icono: "bi-instagram", texto: "@hikeshop.cl" },
    { icono: "bi-clock-fill", texto: "Lunes a sabado de 10:00 a 19:00" },
    { icono: "bi-truck", texto: "Despacho a todo Chile" }
];

export default function Contacto() {
    const formulario = useFormulario(VACIO, REGLAS);
    const { valores, cambiar, marcarTocado, estadoCampo } = formulario;
    const [resultado, setResultado] = useState(null);

    function enviar(evento) {
        evento.preventDefault();
        if (!formulario.validarTodo()) {
            setResultado({ ok: false, mensaje: "Revisa los campos marcados en rojo antes de continuar." });
            return;
        }

        // Los mensajes quedan guardados para revisarlos despues
        const mensajes = leer(CLAVES.mensajes, []);
        guardar(CLAVES.mensajes, [...mensajes, { ...valores, fecha: new Date().toISOString() }]);

        setResultado({ ok: true, mensaje: `Gracias ${valores.nombre.trim()}, recibimos tu mensaje. Te responderemos pronto.` });
        formulario.reiniciar();
    }

    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold"><i className="bi bi-envelope-fill me-3"></i>Contacto</h1>
                <p className="mb-0">Escribenos y te respondemos dentro de 24 horas habiles.</p>
            </section>

            <div className="row g-4">
                <div className="col-12 col-lg-7">
                    <div className="caja-sesion">
                        <h2 className="h4 fw-bold mb-4">Enviar un mensaje</h2>
                        <form onSubmit={enviar} noValidate aria-label="Formulario de contacto">
                            <CampoFormulario id="contacto-nombre" name="nombre" etiqueta="Nombre" nota="(obligatorio, max 100)"
                                className="mb-3" maxLength={100} placeholder="Tu nombre" value={valores.nombre}
                                onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("nombre")} />
                            <CampoFormulario id="contacto-correo" name="correo" etiqueta="Correo electronico" nota="(opcional, max 100)"
                                className="mb-3" maxLength={100} placeholder="nombre@duoc.cl" value={valores.correo}
                                onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("correo")} />
                            <CampoFormulario id="contacto-comentario" name="comentario" como="textarea" etiqueta="Comentario"
                                nota="(obligatorio, max 500)" className="mb-3" rows={4} maxLength={500}
                                placeholder="Cuentanos en que te podemos ayudar" value={valores.comentario}
                                onChange={cambiar} onBlur={marcarTocado} estado={estadoCampo("comentario")} />

                            <button type="submit" className="btn btn-hike w-100 py-2">
                                <i className="bi bi-send me-1"></i> Enviar mensaje
                            </button>
                            <Mensaje resultado={resultado} />
                        </form>
                    </div>
                </div>

                <div className="col-12 col-lg-5">
                    <div className="caja-vidrio p-4 h-100">
                        <h2 className="h4 fw-bold mb-3">Nuestros datos</h2>
                        <ul className="list-unstyled">
                            {DATOS.map(dato => (
                                <li className="mb-3" key={dato.texto}><i className={`bi ${dato.icono} me-2`}></i>{dato.texto}</li>
                            ))}
                        </ul>

                        <h3 className="h5 fw-bold mt-4">Preguntas frecuentes</h3>
                        <p className="mb-2"><strong>Cuanto demora el despacho?</strong><br />48 horas habiles a todo Chile.</p>
                        <p className="mb-2"><strong>Tienen garantia?</strong><br />Si, 12 meses en todo el catalogo.</p>
                        <p className="mb-2"><strong>Puedo retirar en tienda?</strong><br />Si, en nuestra tienda de Providencia.</p>
                        <p className="mb-0"><strong>Me ayudan a elegir el equipo?</strong><br />Si, cuentanos tu ruta y te recomendamos que llevar.</p>
                    </div>
                </div>
            </div>
        </>
    );
}
