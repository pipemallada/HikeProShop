import { fireEvent, render, screen } from "@testing-library/react";
import FiltrosProductos from "../../src/components/FiltrosProductos";
import { FILTROS_INICIALES } from "../../src/utils/filtros";

describe("FiltrosProductos", () => {

    // onCambiar y onLimpiar son mocks: solo se revisa que el componente los llame bien
    let onCambiar;
    let onLimpiar;

    beforeEach(() => {
        onCambiar = jasmine.createSpy("onCambiar");
        onLimpiar = jasmine.createSpy("onLimpiar");
        render(<FiltrosProductos filtros={FILTROS_INICIALES} tipos={["Carpa", "Termo"]} cantidad={11}
            onCambiar={onCambiar} onLimpiar={onLimpiar} />);
    });

    it("muestra los tipos recibidos por props y la cantidad de resultados", () => {
        const tipos = Array.from(screen.getByLabelText("Tipo").options).map(o => o.value);
        expect(tipos).toEqual(["todos", "Carpa", "Termo"]);
        expect(screen.getByTestId("contador-resultados").textContent).toBe("11 producto(s) encontrado(s)");
    });

    it("avisa al padre cada cambio con el nombre del filtro y su valor", () => {
        fireEvent.change(screen.getByLabelText("Buscar producto"), { target: { value: "carpa" } });
        fireEvent.change(screen.getByLabelText("Rango de precio"), { target: { value: "0-29999" } });
        fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "mayor" } });

        expect(onCambiar.calls.allArgs()).toEqual([["texto", "carpa"], ["precio", "0-29999"], ["orden", "mayor"]]);
    });

    it("llama a onLimpiar con el boton de limpiar", () => {
        fireEvent.click(screen.getByRole("button", { name: "Limpiar filtros" }));
        expect(onLimpiar).toHaveBeenCalled();
    });
});
