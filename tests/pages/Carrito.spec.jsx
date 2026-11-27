import { fireEvent, screen } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { ADMIN_INICIAL, CLIENTE, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function aplicarCupon(codigo) {
    fireEvent.change(screen.getByLabelText("Tienes un cupon?"), { target: { value: codigo } });
    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));
}

describe("Pagina del carrito", () => {

    beforeEach(() => {
        limpiarStorage();
        // Termo Stanley ($44.990) x2 y Calcetines ($24.990) x1 = $114.970
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], carrito: [{ id: 21, cantidad: 2 }, { id: 14, cantidad: 1 }] });
    });

    it("muestra un mensaje cuando el carrito esta vacio", () => {
        window.localStorage.removeItem(CLAVES.carrito);
        renderizarApp("/carrito");
        expect(screen.getByText(/Tu carrito está vacío/)).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: /PAGAR/ }));
        expect(screen.getByRole("alert").textContent).toContain("agrega productos antes de pagar");
    });

    it("lista los productos y calcula el total", () => {
        renderizarApp("/carrito");
        expect(screen.getByText("Termo Stanley Classic 1 Litro")).toBeTruthy();
        expect(screen.getByTestId("subtotal").textContent).toBe("$114.970");
        expect(screen.getByTestId("total").textContent).toBe("$114.970");
        expect(screen.getByTestId("contador-carrito").textContent).toBe("3");
    });

    it("suma, resta y quita productos", () => {
        renderizarApp("/carrito");
        fireEvent.click(screen.getAllByLabelText("Sumar una unidad")[1]);
        expect(screen.getByTestId("subtotal").textContent).toBe("$139.960");

        fireEvent.click(screen.getAllByLabelText("Restar una unidad")[0]);
        expect(screen.getByTestId("subtotal").textContent).toBe("$94.970");

        fireEvent.click(screen.getByLabelText("Quitar Calcetines Darn Tough Hiker Micro Crew"));
        expect(screen.queryByText("Calcetines Darn Tough Hiker Micro Crew")).toBeNull();
        expect(leerStorage(CLAVES.carrito)).toEqual([{ id: 21, cantidad: 1 }]);
    });

    it("aplica el cupon MALADA33, rechaza uno inexistente y lo puede quitar", () => {
        renderizarApp("/carrito");

        aplicarCupon("malada33");
        expect(screen.getByText("MALADA33 (33%)")).toBeTruthy();
        expect(screen.getByTestId("descuento").textContent).toBe("-$37.940");
        expect(screen.getByTestId("total").textContent).toBe("$77.030");

        aplicarCupon("CUTURRUFO70");
        expect(screen.getByRole("alert").textContent).toBe('El cupon "CUTURRUFO70" no existe.');
        expect(screen.queryByTestId("descuento")).toBeNull();

        aplicarCupon("BLACKFRIDAY");
        fireEvent.click(screen.getByRole("button", { name: "Quitar cupon" }));
        expect(screen.getByTestId("total").textContent).toBe("$114.970");
    });

    it("un cliente con sesion paga, se descuenta el stock y el carrito queda vacio", () => {
        prepararStorage({ sesion: CLIENTE });
        renderizarApp("/carrito");
        aplicarCupon("XMAS2026");
        fireEvent.click(screen.getByRole("button", { name: /PAGAR/ }));

        expect(screen.getByRole("alert").textContent).toBe("¡Gracias por tu compra, Camila! Tu pedido por $64.383 fue registrado.");
        expect(leerStorage(CLAVES.carrito)).toEqual([]);
        expect(leerStorage(CLAVES.productos).find(p => p.id === 21).stock).toBe(23);
    });

    it("vaciar carrito elimina todo", () => {
        renderizarApp("/carrito");
        fireEvent.click(screen.getByRole("button", { name: /Vaciar carrito/ }));
        expect(screen.getByText(/Tu carrito está vacío/)).toBeTruthy();
        expect(screen.getByTestId("contador-carrito").textContent).toBe("0");
    });
});
