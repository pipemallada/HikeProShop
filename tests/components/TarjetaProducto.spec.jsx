import { act, fireEvent, screen } from "@testing-library/react";
import TarjetaProducto from "../../src/components/TarjetaProducto";
import { productosIniciales } from "../../src/data/productos";
import { CLAVES } from "../../src/utils/storage";
import { leerStorage, limpiarStorage, renderizarConProveedores } from "../helpers";

describe("TarjetaProducto y BotonAgregar", () => {

    beforeEach(limpiarStorage);

    it("muestra nombre, categoria, tipo, precio y enlace al detalle", () => {
        renderizarConProveedores(<TarjetaProducto producto={productosIniciales[0]} />);
        expect(screen.getByRole("heading", { name: "Zapatilla Salomon X Ultra 4 GTX" })).toBeTruthy();
        expect(screen.getByText("Calzado")).toBeTruthy();
        expect(screen.getByText("Zapatilla de Trekking")).toBeTruthy();
        expect(screen.getByText("$159.990")).toBeTruthy();
        expect(screen.getByLabelText("Ver Zapatilla Salomon X Ultra 4 GTX").getAttribute("href")).toBe("/producto/1");
    });

    it("agrega al carrito, muestra 'Agregado' y vuelve al texto original despues de 2 segundos", () => {
        jasmine.clock().install();
        try {
            renderizarConProveedores(<TarjetaProducto producto={productosIniciales[0]} />);
            fireEvent.click(screen.getByRole("button", { name: /Agregar al carrito/ }));

            expect(leerStorage(CLAVES.carrito)).toEqual([{ id: 1, cantidad: 1 }]);
            expect(screen.getByRole("button").textContent).toContain("Agregado");

            act(() => jasmine.clock().tick(2000));
            expect(screen.getByRole("button").textContent).toContain("Agregar al carrito");
        } finally {
            jasmine.clock().uninstall();
        }
    });

    it("avisa cuando ya no queda stock para agregar", () => {
        const cocinilla = productosIniciales.find(p => p.codigo === "CAM008"); // stock 1
        renderizarConProveedores(<TarjetaProducto producto={cocinilla} />);
        const boton = screen.getByRole("button", { name: /Agregar al carrito/ });
        fireEvent.click(boton);
        fireEvent.click(screen.getByRole("button"));
        expect(screen.getByRole("alert").textContent).toBe("Solo hay 1 unidades disponibles.");
    });

    it("deshabilita el boton de un producto agotado", () => {
        renderizarConProveedores(<TarjetaProducto producto={{ ...productosIniciales[0], stock: 0, precio: 0 }} />);
        expect(screen.getByRole("button", { name: /Agotado/ }).disabled).toBeTrue();
        expect(screen.getByText("FREE")).toBeTruthy();
    });
});
