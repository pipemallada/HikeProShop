import { fireEvent, screen } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { leerStorage, limpiarStorage, renderizarApp } from "../helpers";

describe("Paginas informativas y navegacion", () => {

    beforeEach(limpiarStorage);

    it("Nosotros presenta a un unico desarrollador", () => {
        renderizarApp("/nosotros");
        expect(screen.getByRole("heading", { name: "Luis Felipe Mallada" })).toBeTruthy();
        expect(document.querySelectorAll(".card-categoria").length).toBe(1);
    });

    it("Blogs lista las dos entradas y abre el detalle de Torres del Paine", () => {
        renderizarApp("/blogs");
        expect(screen.getByRole("heading", { name: "Con que equipamiento subir el Cerro La Campana" })).toBeTruthy();

        fireEvent.click(screen.getAllByRole("link", { name: "Leer mas" })[1]);
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Como subir a la Base de las Torres del Paine");
        expect(screen.getByText("La ruta paso a paso")).toBeTruthy();
        expect(document.querySelectorAll("ol li").length).toBe(3);
        // La foto es de Wikimedia Commons: se muestra su autor y licencia
        expect(screen.getByRole("link", { name: /AndrewDeAngelo, CC BY-SA 4.0/ }).getAttribute("href")).toContain("commons.wikimedia.org");
    });

    it("un blog inexistente muestra la pagina 404", () => {
        renderizarApp("/blogs/no-existe");
        expect(screen.getByText("Te saliste del sendero")).toBeTruthy();
    });

    it("Contacto valida y guarda el mensaje en localStorage", () => {
        renderizarApp("/contacto");
        expect(screen.getByText("contacto@hikeshop.cl")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: /Enviar mensaje/ }));
        expect(screen.getByText("El nombre es obligatorio.")).toBeTruthy();

        fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Pipe" } });
        fireEvent.change(screen.getByLabelText("Comentario"), { target: { value: "Tienen crampones?" } });
        expect(screen.getByText("Te quedan 483 caracteres.")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

        expect(screen.getByRole("alert").textContent).toContain("Gracias Pipe");
        expect(leerStorage(CLAVES.mensajes)[0].comentario).toBe("Tienen crampones?");
    });

    it("una ruta que no existe muestra la pagina 404 y vuelve al inicio", async () => {
        renderizarApp("/ruta/que/no/existe");
        fireEvent.click(screen.getByRole("link", { name: "Volver al inicio" }));
        expect(screen.getByRole("heading", { name: "Productos destacados" })).toBeTruthy();
        await screen.findAllByRole("button", { name: /Agregar al carrito/ });
    });

    it("sin sesion el panel redirige al login con aviso", () => {
        renderizarApp("/admin");
        expect(screen.getByText("Debes iniciar sesion para entrar al panel de administracion.")).toBeTruthy();
        expect(screen.getByRole("heading", { name: /Mi cuenta HikeShop/ })).toBeTruthy();
    });
});
