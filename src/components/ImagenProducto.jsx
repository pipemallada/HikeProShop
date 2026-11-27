import { useEffect, useState } from "react";
import { rutaImagen } from "../utils/formato";

// Muestra la foto de un producto. Si no tiene imagen, o la URL no carga,
// dibuja un icono en su lugar en vez de la imagen rota del navegador
export default function ImagenProducto({ src, alt, className = "" }) {
    const [fallo, setFallo] = useState(false);

    // Si cambia la URL (por ejemplo al escribirla en el formulario) se vuelve a intentar
    useEffect(() => {
        setFallo(false);
    }, [src]);

    const ruta = rutaImagen(src);

    if (!ruta || fallo) {
        return (
            <div className={`imagen-pendiente ${className}`} role="img" aria-label={alt}>
                <i className="bi bi-image"></i>
                <small>{fallo ? "No se pudo cargar la imagen" : "Imagen pendiente"}</small>
            </div>
        );
    }

    return <img src={ruta} alt={alt} className={className} onError={() => setFallo(true)} />;
}
