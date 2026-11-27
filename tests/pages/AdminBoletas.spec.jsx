import { fireEvent, screen } from "@testing-library/react";
import { ADMIN, CLIENTE, VENDEDOR, db, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

// Una compra hecha por la cliente: 2 termos con cupon MALADA33
function registrarCompra() {
    const termo = db.productos.find(p => p.id === 21);
    db.boletas.push({
        id: 1, usuario: { ...CLIENTE, clave: undefined }, fecha: "2026-11-27T18:30:00",
        subtotal: 89980, descuento: 29693, total: 60287, cupon: "MALADA33",
        detalles: [{ id: 1, producto: { ...termo, categoria: { id: 3, nombre: "Camping" } }, cantidad: 2, precioUnitario: 44990, subtotal: 89980 }]
    });
}

describe("Panel de administracion: boletas", () => {

    beforeEach(() => {
        limpiarStorage();
        registrarCompra();
    });

    it("el vendedor ve la lista de boletas y su detalle", async () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/boletas");

        expect(await screen.findByText(CLIENTE.correo)).toBeTruthy();
        expect(screen.getByText("MALADA33")).toBeTruthy();
        expect(screen.getByText("$60.287")).toBeTruthy();

        fireEvent.click(screen.getByRole("link", { name: "Ver boleta 1" }));
        expect(await screen.findByRole("heading", { name: "Boleta N° 1" })).toBeTruthy();
        expect(screen.getByText("Termo Stanley Classic 1 Litro")).toBeTruthy();
        expect(screen.getByText("Descuento (cupon MALADA33)")).toBeTruthy();
        expect(screen.getByTestId("total-boleta").textContent).toBe("$60.287");
    });

    it("el inicio del panel cuenta las boletas emitidas", async () => {
        prepararStorage({ sesion: ADMIN });
        renderizarApp("/admin");
        await screen.findByText("1", { selector: "[data-testid='total-boletas']" });
        expect((await screen.findByTestId("total-usuarios")).textContent).toBe("3");
    });

    it("muestra un aviso si la boleta no existe", async () => {
        prepararStorage({ sesion: ADMIN });
        renderizarApp("/admin/boletas/99");
        expect((await screen.findByRole("alert")).textContent).toContain("Boleta no encontrada.");
    });

    it("al salir desde el panel vuelve a la tienda sin aviso ni ruta pendiente", async () => {
        prepararStorage({ sesion: ADMIN });
        renderizarApp("/admin/boletas");
        await screen.findByText(CLIENTE.correo);

        fireEvent.click(screen.getByRole("button", { name: "Salir" }));
        expect(screen.getByRole("heading", { name: "Productos destacados" })).toBeTruthy();
        expect(screen.queryByText(/Debes iniciar sesion/)).toBeNull();
        expect(window.localStorage.getItem("SESION_HIKESHOP")).toBeNull();
        await screen.findAllByRole("button", { name: /Agregar al carrito/ });
    });

    it("un cliente no puede entrar a las boletas", () => {
        prepararStorage({ sesion: CLIENTE });
        renderizarApp("/admin/boletas");
        expect(screen.queryByRole("heading", { name: "Boletas" })).toBeNull();
        expect(screen.getByRole("heading", { name: "Productos destacados" })).toBeTruthy();
    });
});
