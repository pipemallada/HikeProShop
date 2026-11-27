import { fireEvent, screen } from "@testing-library/react";
import Navbar from "../../src/components/layout/Navbar";
import { ADMIN_INICIAL, CLIENTE, limpiarStorage, prepararStorage, renderizarConProveedores } from "../helpers";

describe("Navbar", () => {

    beforeEach(limpiarStorage);

    it("muestra los enlaces y la cantidad de productos del carrito", () => {
        prepararStorage({ carrito: [{ id: 1, cantidad: 2 }, { id: 5, cantidad: 1 }] });
        renderizarConProveedores(<Navbar />);
        expect(screen.getAllByRole("link").map(a => a.textContent.trim())).toEqual(
            jasmine.arrayContaining(["HikeShop", "Inicio", "Productos", "Nosotros", "Blogs", "Contacto"])
        );
        expect(screen.getByTestId("contador-carrito").textContent).toBe("3");
    });

    it("saluda al cliente con sesion pero no le muestra el panel", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], sesion: CLIENTE });
        renderizarConProveedores(<Navbar />);
        expect(screen.getByText("Hola, Camila")).toBeTruthy();
        expect(screen.queryByText("Panel")).toBeNull();
    });

    it("muestra el panel al administrador y cierra sesion con Salir", () => {
        prepararStorage({ sesion: ADMIN_INICIAL });
        renderizarConProveedores(<Navbar />);
        expect(screen.getByText("Panel").getAttribute("href")).toBe("/admin");

        fireEvent.click(screen.getByText("Salir"));
        expect(screen.queryByText(/Hola,/)).toBeNull();
        expect(window.localStorage.getItem("USUARIO_ACTIVO")).toBeNull();
    });

    it("abre y cierra el menu movil con el boton hamburguesa", () => {
        renderizarConProveedores(<Navbar />);
        const boton = screen.getByLabelText("Activar navegacion");
        const menu = document.getElementById("menu-principal");

        expect(menu.classList).not.toContain("show");
        fireEvent.click(boton);
        expect(menu.classList).toContain("show");
        expect(boton.getAttribute("aria-expanded")).toBe("true");
        fireEvent.click(boton);
        expect(menu.classList).not.toContain("show");
    });
});
