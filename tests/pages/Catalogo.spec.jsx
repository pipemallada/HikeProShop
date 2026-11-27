import { fireEvent, screen } from "@testing-library/react";
import { db, limpiarStorage, renderizarApp } from "../helpers";

const tarjetas = () => document.querySelectorAll("article.card-producto").length;
const esperarProductos = () => screen.findAllByRole("button", { name: /Agregar al carrito|Agotado/ });

describe("Paginas de productos", () => {

    beforeEach(limpiarStorage);

    it("el home muestra 8 destacados y las 4 categorias que entrega la API", async () => {
        renderizarApp("/");
        await esperarProductos();
        expect(tarjetas()).toBe(8);
        ["Calzado", "Vestuario", "Camping", "Equipamiento"].forEach(nombre => {
            expect(screen.getByRole("heading", { name: nombre })).toBeTruthy();
        });
        expect(document.querySelectorAll(".carousel-item").length).toBe(3);
    });

    it("el catalogo muestra los 30 productos y filtra por busqueda", async () => {
        renderizarApp("/productos");
        await esperarProductos();
        expect(tarjetas()).toBe(30);
        expect(screen.getByTestId("contador-resultados").textContent).toBe("30 producto(s) encontrado(s)");

        fireEvent.change(screen.getByLabelText("Buscar producto"), { target: { value: "mochila" } });
        expect(tarjetas()).toBe(3);

        fireEvent.change(screen.getByLabelText("Buscar producto"), { target: { value: "zzz" } });
        expect(screen.getByText("No encontramos productos con esos filtros.")).toBeTruthy();

        fireEvent.click(screen.getByLabelText("Limpiar filtros"));
        expect(tarjetas()).toBe(30);
    });

    it("cada categoria tiene su propia ruta y sus tipos", async () => {
        renderizarApp("/productos/camping");
        await esperarProductos();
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

    it("una categoria que no existe muestra la pagina 404", async () => {
        renderizarApp("/productos/consolas");
        expect(await screen.findByRole("heading", { name: "Te saliste del sendero" })).toBeTruthy();
    });

    it("el detalle muestra el producto, avisa stock critico y permite agregarlo", async () => {
        renderizarApp("/producto/5");
        expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Bota Scarpa Mont Blanc Pro GTX");
        expect(screen.getByText("CAL005")).toBeTruthy();
        expect(screen.getByText("Ultimas unidades disponibles")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: /Agregar al carrito/ }));
        expect(screen.getByTestId("contador-carrito").textContent).toBe("1");
    });

    it("un producto inexistente muestra un aviso", async () => {
        renderizarApp("/producto/999");
        expect(await screen.findByText("El producto que buscas no existe.")).toBeTruthy();
    });

    it("si el backend no responde muestra el error y permite reintentar", async () => {
        db.apagado = true;
        renderizarApp("/productos");
        expect((await screen.findByRole("alert")).textContent).toContain("No se pudo conectar con el servidor");

        db.apagado = false;
        fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
        await esperarProductos();
        expect(tarjetas()).toBe(30);
    });
});
