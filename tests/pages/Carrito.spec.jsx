import { fireEvent, screen } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { CLIENTE, db, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function aplicarCupon(codigo) {
    fireEvent.change(screen.getByLabelText("Tienes un cupon?"), { target: { value: codigo } });
    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));
}

async function abrirCarrito() {
    renderizarApp("/carrito");
    await screen.findByRole("heading", { name: /Mi carrito de compras/ });
}

describe("Pagina del carrito", () => {

    beforeEach(() => {
        limpiarStorage();
        // Termo Stanley ($44.990) x2 y Calcetines ($24.990) x1 = $114.970
        prepararStorage({ carrito: [{ id: 21, cantidad: 2 }, { id: 14, cantidad: 1 }] });
    });

    it("muestra Cargando mientras llegan los productos", async () => {
        renderizarApp("/carrito");
        expect(screen.getByRole("status").textContent).toContain("Cargando");
        await screen.findByRole("heading", { name: /Mi carrito de compras/ });
    });

    it("muestra un mensaje cuando el carrito esta vacio", async () => {
        window.localStorage.removeItem(CLAVES.carrito);
        await abrirCarrito();
        expect(screen.getByText(/Tu carrito está vacío/)).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: /PAGAR/ }));
        expect(screen.getByRole("alert").textContent).toContain("agrega productos antes de pagar");
    });

    it("lista los productos y calcula el total", async () => {
        await abrirCarrito();
        expect(screen.getByText("Termo Stanley Classic 1 Litro")).toBeTruthy();
        expect(screen.getByTestId("subtotal").textContent).toBe("$114.970");
        expect(screen.getByTestId("total").textContent).toBe("$114.970");
        expect(screen.getByTestId("contador-carrito").textContent).toBe("3");
    });

    it("suma, resta y quita productos", async () => {
        await abrirCarrito();
        fireEvent.click(screen.getAllByLabelText("Sumar una unidad")[1]);
        expect(screen.getByTestId("subtotal").textContent).toBe("$139.960");

        fireEvent.click(screen.getAllByLabelText("Restar una unidad")[0]);
        expect(screen.getByTestId("subtotal").textContent).toBe("$94.970");

        fireEvent.click(screen.getByLabelText("Quitar Calcetines Darn Tough Hiker Micro Crew"));
        expect(screen.queryByText("Calcetines Darn Tough Hiker Micro Crew")).toBeNull();
        expect(leerStorage(CLAVES.carrito)).toEqual([{ id: 21, cantidad: 1 }]);
    });

    it("valida el cupon MALADA33 en la API, rechaza uno inexistente y lo puede quitar", async () => {
        await abrirCarrito();

        aplicarCupon("malada33");
        expect(await screen.findByText("MALADA33 (33%)")).toBeTruthy();
        expect(screen.getByTestId("descuento").textContent).toBe("-$37.940");
        expect(screen.getByTestId("total").textContent).toBe("$77.030");

        aplicarCupon("CUTURRUFO70");
        expect(await screen.findByText('El cupon "CUTURRUFO70" no existe.')).toBeTruthy();
        expect(screen.queryByTestId("descuento")).toBeNull();

        aplicarCupon("BLACKFRIDAY");
        fireEvent.click(await screen.findByRole("button", { name: "Quitar cupon" }));
        expect(screen.getByTestId("total").textContent).toBe("$114.970");
    });

    it("un cliente con sesion paga: se crea la boleta, se recarga el stock y el carrito queda vacio", async () => {
        prepararStorage({ sesion: CLIENTE });
        await abrirCarrito();
        aplicarCupon("XMAS2026");
        await screen.findByText("XMAS2026 (44%)");
        fireEvent.click(screen.getByRole("button", { name: /PAGAR/ }));

        expect((await screen.findByText(/Gracias por tu compra/)).textContent)
            .toBe("¡Gracias por tu compra, Camila! Tu boleta N° 1 por $64.383 fue registrada.");
        expect(leerStorage(CLAVES.carrito)).toEqual([]);
        expect(db.boletas[0].usuario.correo).toBe(CLIENTE.correo);
        expect(db.productos.find(p => p.id === 21).stock).toBe(23);
    });

    it("vaciar carrito elimina todo", async () => {
        await abrirCarrito();
        fireEvent.click(screen.getByRole("button", { name: /Vaciar carrito/ }));
        expect(screen.getByText(/Tu carrito está vacío/)).toBeTruthy();
        expect(screen.getByTestId("contador-carrito").textContent).toBe("0");
    });
});
