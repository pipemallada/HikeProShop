import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Carrusel, { DIAPOSITIVAS } from "../../src/components/Carrusel";
import { FUTURO_ROUTER } from "../../src/App";

const activa = () => document.querySelector(".carousel-item.active h1").textContent;

describe("Carrusel", () => {

    // jasmine.clock() reemplaza setInterval por un reloj falso que se avanza a mano
    beforeEach(() => jasmine.clock().install());
    afterEach(() => jasmine.clock().uninstall());

    const montar = props => render(<MemoryRouter future={FUTURO_ROUTER}><Carrusel {...props} /></MemoryRouter>);

    it("parte en la primera diapositiva y avanza sola segun el intervalo", () => {
        montar({ intervalo: 3000 });
        expect(activa()).toBe(DIAPOSITIVAS[0].titulo);

        act(() => jasmine.clock().tick(3000));
        expect(activa()).toBe(DIAPOSITIVAS[1].titulo);

        act(() => jasmine.clock().tick(6000));
        expect(activa()).toBe(DIAPOSITIVAS[0].titulo);
    });

    it("se mueve con las flechas y los indicadores", () => {
        montar({ intervalo: 0 });

        fireEvent.click(screen.getByText("Anterior").closest("button"));
        expect(activa()).toBe(DIAPOSITIVAS[2].titulo);

        fireEvent.click(screen.getByText("Siguiente").closest("button"));
        expect(activa()).toBe(DIAPOSITIVAS[0].titulo);

        fireEvent.click(screen.getByLabelText("Diapositiva 2"));
        expect(activa()).toBe(DIAPOSITIVAS[1].titulo);
        expect(screen.getByLabelText("Diapositiva 2").className).toBe("active");
    });

    it("acepta diapositivas propias por props", () => {
        montar({ diapositivas: [{ icono: "bi-sun", titulo: "Solo una", texto: "x", enlace: "/", boton: "Ir", imagen: "https://a.com/f.jpg" }] });
        expect(activa()).toBe("Solo una");
        expect(document.querySelector(".fondo-portada").getAttribute("src")).toBe("https://a.com/f.jpg");
    });
});
