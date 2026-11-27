import { fireEvent, screen, within } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { ADMIN_INICIAL, CLIENTE, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function escribir(etiqueta, valor) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

describe("Panel de administracion: usuarios", () => {

    beforeEach(() => {
        limpiarStorage();
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], sesion: ADMIN_INICIAL });
    });

    it("lista los usuarios con su rol", () => {
        renderizarApp("/admin/usuarios");
        expect(document.querySelectorAll("tbody tr").length).toBe(2);
        expect(screen.getByText("camila@gmail.com")).toBeTruthy();
    });

    it("crea un vendedor desde el panel", () => {
        renderizarApp("/admin/usuarios/nuevo");
        escribir("RUN", "111111111");
        escribir("Nombre", "Victor");
        escribir("Apellidos", "Diaz");
        escribir("Correo electronico", "victor@duoc.cl");
        escribir("Contraseña", "vende1");
        escribir("Tipo de usuario", "Vendedor");
        escribir("Region", "Región Metropolitana");
        escribir("Comuna", "Maipú");
        escribir("Direccion", "Pajaritos 100");
        fireEvent.click(screen.getByRole("button", { name: /Crear usuario/ }));

        expect(screen.getByRole("alert").textContent).toBe("Usuario creado correctamente.");
        expect(leerStorage(CLAVES.usuarios).find(u => u.run === "111111111").tipo).toBe("Vendedor");
    });

    it("edita un usuario elegido desde el listado", () => {
        renderizarApp("/admin/usuarios");
        fireEvent.click(within(screen.getByText("camila@gmail.com").closest("tr")).getByTitle("Editar usuario"));

        expect(screen.getByLabelText("Comuna").value).toBe("Viña del Mar");
        escribir("Direccion", "Av. Libertad 500");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));

        expect(screen.getByRole("alert").textContent).toContain("actualizado correctamente");
        expect(leerStorage(CLAVES.usuarios).find(u => u.run === CLIENTE.run).direccion).toBe("Av. Libertad 500");
    });

    it("no deja que el administrador se elimine a si mismo y si elimina a otros", () => {
        spyOn(window, "confirm").and.returnValue(true);
        renderizarApp("/admin/usuarios");

        fireEvent.click(within(screen.getByText("pipemallada@duoc.cl").closest("tr")).getByTitle("Eliminar usuario"));
        expect(screen.getByRole("alert").textContent).toContain("No puedes eliminar tu propia cuenta");

        fireEvent.click(within(screen.getByText("camila@gmail.com").closest("tr")).getByTitle("Eliminar usuario"));
        expect(document.querySelectorAll("tbody tr").length).toBe(1);
    });

    it("pide confirmacion si el administrador se cambia a Cliente", () => {
        const confirmar = spyOn(window, "confirm").and.returnValue(false);
        renderizarApp(`/admin/usuarios/editar/${ADMIN_INICIAL.run}`);
        escribir("Tipo de usuario", "Cliente");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));
        expect(confirmar).toHaveBeenCalled();
        expect(leerStorage(CLAVES.usuarios)[0].tipo).toBe("Administrador");
    });
});
