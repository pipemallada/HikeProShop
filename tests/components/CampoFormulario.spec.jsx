import { fireEvent, render, screen } from "@testing-library/react";
import CampoFormulario from "../../src/components/CampoFormulario";

describe("CampoFormulario", () => {

    it("muestra etiqueta, nota y sin estado no marca el campo", () => {
        render(<CampoFormulario id="c-nombre" name="nombre" etiqueta="Nombre" nota="(max 50)" value="" onChange={() => {}} />);
        const campo = screen.getByLabelText("Nombre");
        expect(campo.className).toBe("form-control");
        expect(screen.getByText("(max 50)")).toBeTruthy();
    });

    it("pinta el error en rojo con su mensaje", () => {
        render(<CampoFormulario id="c-correo" name="correo" etiqueta="Correo" value="x"
            estado={{ valido: false, mensaje: "Correo invalido" }} onChange={() => {}} />);
        const campo = screen.getByLabelText("Correo");
        expect(campo.classList).toContain("is-invalid");
        expect(campo.getAttribute("aria-invalid")).toBe("true");
        expect(document.getElementById("ayuda-c-correo").textContent).toBe("Correo invalido");
    });

    it("pinta en verde un valor valido y llama a onChange (mock) al escribir", () => {
        const alCambiar = jasmine.createSpy("onChange");
        render(<CampoFormulario id="c-clave" name="clave" etiqueta="Clave" value="Hike2026"
            estado={{ valido: true, mensaje: "Contraseña valida." }} onChange={alCambiar} />);

        const campo = screen.getByLabelText("Clave");
        expect(campo.classList).toContain("is-valid");
        expect(document.getElementById("ayuda-c-clave").classList).toContain("ayuda-ok");

        fireEvent.change(campo, { target: { value: "otra" } });
        expect(alCambiar).toHaveBeenCalledTimes(1);
    });

    it("puede ser un select con sus opciones o un textarea", () => {
        const { rerender } = render(
            <CampoFormulario id="c-cat" name="categoria" etiqueta="Categoria" como="select" value="" onChange={() => {}}>
                <option value="">Elige</option>
                <option value="Camping">Camping</option>
            </CampoFormulario>
        );
        expect(screen.getByLabelText("Categoria").tagName).toBe("SELECT");
        expect(screen.getAllByRole("option").length).toBe(2);

        rerender(<CampoFormulario id="c-com" name="comentario" etiqueta="Comentario" como="textarea" value="" onChange={() => {}} />);
        expect(screen.getByLabelText("Comentario").tagName).toBe("TEXTAREA");
    });
});
