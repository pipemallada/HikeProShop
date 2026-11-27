import { fireEvent, screen } from "@testing-library/react";
import { limpiarStorage, renderizarApp } from "../helpers";

const tarjetas = () => document.querySelectorAll("article.card-producto").length;

describe("Paginas de productos", () => {

    beforeEach(limpiarStorage);

    it("el home muestra 8 destacados, las 4 categorias y el carrusel", () => {
        renderizarApp("/");
        expect(tarjetas()).toBe(8);
        ["Calzado", "Vestuario", "Camping", "Equipamiento"].forEach(nombre => {
            expect(screen.getByRole("heading", { name: nombre })).toBeTruthy();
        });
        expect(document.querySelectorAll(".carousel-item").length).toBe(3);
    });

    it("el catalogo muestra los 30 productos y filtra por busqueda", () => {
        renderizarApp("/productos");
        expect(tarjetas()).toBe(30);
        expect(screen.getByTestId("contador-resultados").textContent).toBe("30 producto(s) encontrado(s)");

        fireEvent.change(screen.getByLabelText("Buscar producto"), { target: { value: "mochila" } });
        expect(tarjetas()).toBe(3);

        fireEvent.change(screen.getByLabelText("Buscar producto"), { target: { value: "zzz" } });
        expect(screen.getByText("No encontramos productos con esos filtros.")).toBeTruthy();

        fireEvent.click(screen.getByLabelText("Limpiar filtros"));
        expect(tarjetas()).toBe(30);
    });

    it("cada categoria tiene su propia ruta y sus tipos", () => {
        renderizarApp("/productos/camping");
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Camping");
        expect(tarjetas()).toBe(8);

        fireEvent.change(screen.getByLabelText("Tipo"), { target: { value: "Carpa" } });
        expect(tarjetas()).toBe(3);

        fireEvent.click(screen.getByRole("link", { name: /Vestuario/ }));
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Vestuario");
        expect(tarjetas()).toBe(8);
        // Al cambiar de categoria los filtros vuelven a "Todos"
        expect(screen.getByLabelText("Tipo").value).toBe("todos");
    });

    it("una categoria que no existe muestra la pagina 404", () => {
        renderizarApp("/productos/consolas");
        expect(screen.getByRole("heading", { name: "Te saliste del sendero" })).toBeTruthy();
    });

    it("el detalle muestra el producto, avisa stock critico y permite agregarlo", () => {
        renderizarApp("/producto/5");
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Bota Scarpa Mont Blanc Pro GTX");
        expect(screen.getByText("CAL005")).toBeTruthy();
        expect(screen.getByText("Ultimas unidades disponibles")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: /Agregar al carrito/ }));
        expect(screen.getByTestId("contador-carrito").textContent).toBe("1");
    });

    it("un producto inexistente muestra un aviso", () => {
        renderizarApp("/producto/999");
        expect(screen.getByText("El producto que buscas no existe.")).toBeTruthy();
    });
});
