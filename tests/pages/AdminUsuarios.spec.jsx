import { fireEvent, screen, within } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { ADMIN, CLIENTE, VENDEDOR, db, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function escribir(etiqueta, valor) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

const filaDe = async texto => (await screen.findByText(texto)).closest("tr");

describe("Panel de administracion: usuarios", () => {

    beforeEach(() => {
        limpiarStorage();
        prepararStorage({ sesion: ADMIN });
    });

    it("lista los usuarios de la API con su rol y estado", async () => {
        renderizarApp("/admin/usuarios");
        expect(within(await filaDe(CLIENTE.correo)).getByText("Cliente")).toBeTruthy();
        expect(document.querySelectorAll("tbody tr").length).toBe(3);
        expect(screen.getAllByText("Activo").length).toBe(3);
    });

    it("crea un vendedor desde el panel", async () => {
        renderizarApp("/admin/usuarios/nuevo");
        escribir("RUN", "123456785");
        escribir("Nombre", "Pedro");
        escribir("Apellidos", "Diaz");
        escribir("Correo electronico", "pedro@duoc.cl");
        escribir("Contraseña", "vende1");
        escribir("Tipo de usuario", "Vendedor");
        escribir("Region", "Región Metropolitana");
        escribir("Comuna", "Maipú");
        escribir("Direccion", "Pajaritos 100");
        fireEvent.click(screen.getByRole("button", { name: /Crear usuario/ }));

        expect(await screen.findByText("Usuario creado correctamente.")).toBeTruthy();
        expect(db.usuarios.find(u => u.run === "123456785")).toEqual(jasmine.objectContaining({ rol: "VENDEDOR", activo: true }));
    });

    it("edita un usuario: la contraseña es opcional y se puede desactivar", async () => {
        renderizarApp("/admin/usuarios");
        fireEvent.click(within(await filaDe(CLIENTE.correo)).getByTitle("Editar usuario"));

        expect(screen.getByLabelText("Comuna").value).toBe("Viña del Mar");
        expect(screen.getByLabelText("Contraseña").value).toBe("");
        escribir("Direccion", "Av. Libertad 500");
        escribir("Estado", "false");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));

        expect(await screen.findByText(/actualizado correctamente/)).toBeTruthy();
        const camila = db.usuarios.find(u => u.id === CLIENTE.id);
        expect(camila).toEqual(jasmine.objectContaining({ direccion: "Av. Libertad 500", activo: false, clave: CLIENTE.clave }));
    });

    it("muestra el rechazo del backend si el administrador intenta quitarse el rol", async () => {
        renderizarApp(`/admin/usuarios/editar/${ADMIN.run}`);
        await screen.findByLabelText("Tipo de usuario");
        escribir("Tipo de usuario", "Cliente");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));
        expect(await screen.findByText("No puedes quitarte el rol de administrador ni desactivar tu propia cuenta.")).toBeTruthy();
        expect(leerStorage(CLAVES.sesion).usuario.rol).toBe("ADMINISTRADOR");
    });

    it("no deja que el administrador se elimine a si mismo y si elimina a otros", async () => {
        spyOn(window, "confirm").and.returnValue(true);
        renderizarApp("/admin/usuarios");

        fireEvent.click(within(await filaDe(ADMIN.correo)).getByTitle("Eliminar usuario"));
        expect(await screen.findByText(/No puedes eliminar tu propia cuenta/)).toBeTruthy();

        fireEvent.click(within(await filaDe(CLIENTE.correo)).getByTitle("Eliminar usuario"));
        expect(await screen.findByText("Usuario eliminado.")).toBeTruthy();
        expect(document.querySelectorAll("tbody tr").length).toBe(2);
    });

    it("el vendedor no ve usuarios en el menu ni puede entrar a la lista", async () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/usuarios");
        expect(screen.getByText("Tu cuenta no tiene permisos para entrar a esa seccion.")).toBeTruthy();
        expect(screen.queryByRole("link", { name: /Listado de usuarios/ })).toBeNull();
        expect(screen.getByRole("link", { name: /Boletas/ })).toBeTruthy();
        expect(screen.queryByTestId("total-usuarios")).toBeNull();
        await screen.findByTestId("total-productos");
    });
});
