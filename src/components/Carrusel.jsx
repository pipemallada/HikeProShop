import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Diapositivas de la portada. Las fotos (imagen) se agregan manualmente
export const DIAPOSITIVAS = [
    {
        icono: "bi-backpack2-fill", titulo: "Equipate para la montaña", imagen: "",
        texto: "Mochilas, bastones, linternas frontales e hidratacion para que tu proxima salida al cerro sea segura y comoda.",
        enlace: "/productos/equipamiento", boton: "Ver equipamiento"
    },
    {
        icono: "bi-tree-fill", titulo: "Acampa bajo las estrellas", imagen: "",
        texto: "Carpas, sacos de dormir, colchonetas, termos y cocinillas para tus travesias de varios dias.",
        enlace: "/productos/camping", boton: "Ver camping"
    },
    {
        icono: "bi-person-walking", titulo: "Cada paso cuenta", imagen: "",
        texto: "Zapatillas de trekking, botas de montaña y sandalias de las mejores marcas, con envio a todo Chile.",
        enlace: "/productos/calzado", boton: "Ver calzado"
    }
];

// Carrusel hecho con estado de React: la diapositiva activa avanza sola
// cada "intervalo" milisegundos y tambien con las flechas o los puntos
export default function Carrusel({ diapositivas = DIAPOSITIVAS, intervalo = 6000 }) {
    const [activa, setActiva] = useState(0);
    const total = diapositivas.length;

    useEffect(() => {
        if (!intervalo || total < 2) return undefined;
        const temporizador = setInterval(() => setActiva(actual => (actual + 1) % total), intervalo);
        return () => clearInterval(temporizador);
    }, [intervalo, total, activa]);

    const anterior = () => setActiva(actual => (actual - 1 + total) % total);
    const siguiente = () => setActiva(actual => (actual + 1) % total);

    return (
        <div id="carruselHero" className="carousel slide caja-vidrio overflow-hidden">
            <div className="carousel-indicators mb-0 pb-3">
                {diapositivas.map((diapositiva, indice) => (
                    // data-bs-target se deja para que apliquen los estilos de Bootstrap
                    <button key={diapositiva.titulo} type="button" data-bs-target="#carruselHero"
                        className={indice === activa ? "active" : ""}
                        aria-current={indice === activa} aria-label={`Diapositiva ${indice + 1}`}
                        onClick={() => setActiva(indice)}></button>
                ))}
            </div>

            <div className="carousel-inner">
                {diapositivas.map((diapositiva, indice) => (
                    <div key={diapositiva.titulo} className={`carousel-item${indice === activa ? " active" : ""}`}
                        aria-hidden={indice !== activa}>
                        <div className="portada-hike d-flex flex-column justify-content-center p-4 p-md-5">
                            {diapositiva.imagen && <img src={diapositiva.imagen} className="fondo-portada" alt="" />}
                            <div className="contenido-portada">
                                <i className={`bi ${diapositiva.icono} display-3`}></i>
                                <h1 className="fw-bold display-5 mt-3 mb-2">{diapositiva.titulo}</h1>
                                <p className="lead w-75 d-none d-md-block">{diapositiva.texto}</p>
                                <Link to={diapositiva.enlace} className="btn btn-portada mt-3" style={{ width: "fit-content" }}>
                                    {diapositiva.boton}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="carousel-control-prev" type="button" onClick={anterior}>
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Anterior</span>
            </button>
            <button className="carousel-control-next" type="button" onClick={siguiente}>
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Siguiente</span>
            </button>
        </div>
    );
}
