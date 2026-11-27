// Campo de formulario reutilizable: etiqueta, control (input, select o
// textarea), borde verde/rojo y mensaje de ayuda bajo el campo.
// "estado" es lo que devuelve la validacion: { valido, mensaje } o null
export default function CampoFormulario({
    id, etiqueta, nota, como = "input", estado = null, value, className = "", children, ...resto
}) {
    const clases = [como === "select" ? "form-select" : "form-control"];

    if (estado) {
        if (!estado.valido) clases.push("is-invalid");
        else if (String(value ?? "").trim() !== "") clases.push("is-valid");
    }

    const Control = como;
    const idAyuda = `ayuda-${id}`;

    return (
        <div className={className}>
            <label htmlFor={id} className="form-label fw-bold">{etiqueta}</label>
            {nota && <> <span className="text-muted small">{nota}</span></>}
            <Control id={id} value={value} className={clases.join(" ")} aria-describedby={idAyuda}
                aria-invalid={estado ? !estado.valido : undefined} {...resto}>
                {como === "select" ? children : undefined}
            </Control>
            <small className={`ayuda-campo${estado && estado.valido ? " ayuda-ok" : ""}`} id={idAyuda}>
                {estado ? estado.mensaje : ""}
            </small>
        </div>
    );
}
