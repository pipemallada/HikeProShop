import { fireEvent, render, screen } from "@testing-library/react";
import ImagenProducto from "../../src/components/ImagenProducto";

describe("ImagenProducto", () => {

    it("muestra un icono de reemplazo cuando el producto no tiene imagen", () => {
        render(<ImagenProducto src="" alt="Carpa MSR" />);
        expect(screen.getByRole("img", { name: "Carpa MSR" }).textContent).toContain("Imagen pendiente");
        expect(document.querySelector("img")).toBeNull();
    });

    it("dibuja la imagen desde una URL y deja absolutas las rutas locales", () => {
        const { rerender } = render(<ImagenProducto src="https://ejemplo.com/carpa.jpg" alt="Carpa" />);
        expect(screen.getByAltText("Carpa").getAttribute("src")).toBe("https://ejemplo.com/carpa.jpg");

        rerender(<ImagenProducto src="img/carpa.jpg" alt="Carpa" />);
        expect(screen.getByAltText("Carpa").getAttribute("src")).toBe("/img/carpa.jpg");
    });

    it("si la URL no carga, cambia su estado y muestra el aviso; con otra URL lo vuelve a intentar", () => {
        const { rerender } = render(<ImagenProducto src="https://ejemplo.com/rota.jpg" alt="Bota" />);
        fireEvent.error(screen.getByAltText("Bota"));
        expect(screen.getByRole("img", { name: "Bota" }).textContent).toContain("No se pudo cargar la imagen");

        rerender(<ImagenProducto src="https://ejemplo.com/otra.jpg" alt="Bota" />);
        expect(screen.getByAltText("Bota").tagName).toBe("IMG");
    });
});
