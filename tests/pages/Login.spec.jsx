import { fireEvent, screen } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { ADMIN_INICIAL, CLIENTE, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function escribir(etiqueta, valor) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

function entrar(correo, clave) {
    escribir("Correo electronico", correo);
    escribir("Contraseña", clave);
    fireEvent.click(screen.getByRole("button", { name: /Entrar/ }));
}

describe("Pagina de Login y Registro", () => {

    beforeEach(limpiarStorage);

    it("valida el formulario antes de intentar entrar", () => {
        renderizarApp("/login");
        entrar("alguien@hotmail.com", "12");
        expect(screen.getByText("Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com")).toBeTruthy();
        expect(screen.getByText("La contraseña debe tener entre 4 y 10 caracteres.")).toBeTruthy();
        expect(screen.getByRole("alert").textContent).toContain("Revisa los campos marcados en rojo");
    });

    it("muestra un error con credenciales incorrectas", () => {
        renderizarApp("/login");
        entrar("pipemallada@duoc.cl", "otra1");
        expect(screen.getByRole("alert").textContent).toBe("Correo o contraseña incorrectos. Revisa tus datos.");
    });

    it("el administrador entra al panel con pipemallada@duoc.cl", () => {
        renderizarApp("/login");
        entrar("pipemallada@duoc.cl", "Hike2026");
        expect(screen.getByRole("heading", { name: "Panel de administracion" })).toBeTruthy();
        expect(screen.getByTestId("nombre-admin").textContent).toBe("Luis Felipe (Administrador)");
        expect(screen.getByTestId("total-productos").textContent).toBe("30");
        expect(screen.getByTestId("total-criticos").textContent).toBe("3");
    });

    it("un cliente vuelve al carrito si venia de pagar", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], carrito: [{ id: 2, cantidad: 1 }] });
        renderizarApp("/carrito");
        fireEvent.click(screen.getByRole("button", { name: /PAGAR/ }));
        expect(screen.getByText("Debes iniciar sesion para completar tu compra.")).toBeTruthy();

        entrar("camila@gmail.com", "clave1");
        expect(screen.getByRole("heading", { name: /Mi carrito de compras/ })).toBeTruthy();
        expect(screen.getByText("Hola, Camila")).toBeTruthy();
    });

    it("registra un cliente nuevo con todas las validaciones", () => {
        renderizarApp("/login");
        fireEvent.click(screen.getByRole("tab", { name: /Crear cuenta/ }));

        escribir("RUN", "20202020-8");
        expect(screen.getByText("Escribe el RUN sin puntos ni guion. Ejemplo: 21456789K")).toBeTruthy();

        escribir("RUN", "202020208");
        escribir("Nombre", "Ana");
        escribir("Apellidos", "Perez Soto");
        escribir("Correo electronico", "ana@gmail.com");
        escribir("Contraseña", "abcd1");
        escribir("Repetir contraseña", "abcd2");
        expect(screen.getByText("Las contraseñas no coinciden.")).toBeTruthy();
        escribir("Repetir contraseña", "abcd1");

        escribir("Region", "Región del Maule");
        escribir("Comuna", "Talca");
        escribir("Direccion", "1 Norte 123");

        fireEvent.click(screen.getByRole("button", { name: /Crear mi cuenta/ }));
        expect(screen.getByRole("alert").textContent).toBe("Debes aceptar los terminos y condiciones.");

        fireEvent.click(screen.getByLabelText(/Acepto los terminos/));
        fireEvent.click(screen.getByRole("button", { name: /Crear mi cuenta/ }));
        expect(screen.getByRole("alert").textContent).toContain("Cuenta creada correctamente");

        const ana = leerStorage(CLAVES.usuarios).find(u => u.run === "202020208");
        expect(ana).toEqual(jasmine.objectContaining({ tipo: "Cliente", comuna: "Talca", correo: "ana@gmail.com" }));
    });

    it("al cambiar la region se reinician las comunas disponibles", () => {
        renderizarApp("/login");
        fireEvent.click(screen.getByRole("button", { name: "Registrate aqui" }));

        escribir("Region", "Región de Magallanes");
        escribir("Comuna", "Puerto Natales");
        escribir("Region", "Región de Coquimbo");

        const comuna = screen.getByLabelText("Comuna");
        expect(comuna.value).toBe("");
        expect(Array.from(comuna.options).map(o => o.value)).toContain("La Serena");
    });
});
