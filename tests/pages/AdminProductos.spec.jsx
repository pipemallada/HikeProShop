import { fireEvent, screen, within } from "@testing-library/react";
import { CLAVES } from "../../src/utils/storage";
import { ADMIN_INICIAL, VENDEDOR, leerStorage, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function escribir(etiqueta, valor) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

function filaDe(nombre) {
    return screen.getByText(nombre).closest("tr");
}

describe("Panel de administracion: CRUD de productos", () => {

    beforeEach(() => {
        limpiarStorage();
        prepararStorage({ usuarios: [ADMIN_INICIAL, VENDEDOR], sesion: ADMIN_INICIAL });
    });

    it("READ: lista los 30 productos con acciones de editar y eliminar", () => {
        renderizarApp("/admin/productos");
        expect(document.querySelectorAll("tbody tr").length).toBe(30);
        expect(within(filaDe("Cocinilla Jetboil Flash")).getByTitle("Stock critico")).toBeTruthy();
        expect(screen.getAllByTitle("Editar producto").length).toBe(30);
    });

    it("CREATE: crea un producto con imagen por URL y muestra la vista previa", () => {
        renderizarApp("/admin/productos/nuevo");

        escribir("Imagen (URL)", "esto no es una url");
        expect(screen.getByText(/Ingresa una URL que empiece con http/)).toBeTruthy();
        expect(screen.getByTestId("vista-previa").querySelector("img")).toBeNull();

        escribir("Codigo", "equ008");
        escribir("Nombre", "Casco Petzl Boreo");
        escribir("Descripcion", "Casco liviano para escalada y via ferrata.");
        escribir("Precio", "79990");
        escribir("Stock", "6");
        escribir("Stock critico", "2");
        escribir("Categoria", "Equipamiento");
        escribir("Tipo de producto", "Casco");
        escribir("Imagen (URL)", "https://cdn.ejemplo.cl/casco.jpg");

        expect(screen.getByTestId("vista-previa").querySelector("img").getAttribute("src")).toBe("https://cdn.ejemplo.cl/casco.jpg");

        fireEvent.click(screen.getByRole("button", { name: /Guardar producto/ }));
        expect(screen.getByRole("alert").textContent).toBe("Producto guardado correctamente.");
        // El formulario queda limpio para cargar otro
        expect(screen.getByLabelText("Codigo").value).toBe("");

        const guardado = leerStorage(CLAVES.productos).find(p => p.codigo === "EQU008");
        expect(guardado).toEqual(jasmine.objectContaining({
            id: 31, imagen: "https://cdn.ejemplo.cl/casco.jpg", categoria: "Equipamiento", tipo: "Casco", stock: 6
        }));
    });

    it("CREATE: no guarda si faltan datos o si el codigo ya existe", () => {
        renderizarApp("/admin/productos/nuevo");
        fireEvent.click(screen.getByRole("button", { name: /Guardar producto/ }));
        expect(screen.getByText("El codigo es obligatorio.")).toBeTruthy();
        expect(screen.getByText("Selecciona una categoria.")).toBeTruthy();

        escribir("Codigo", "CAL001");
        escribir("Nombre", "Repetido");
        escribir("Precio", "1000");
        escribir("Stock", "1");
        escribir("Categoria", "Calzado");
        escribir("Tipo de producto", "Bota");
        fireEvent.click(screen.getByRole("button", { name: /Guardar producto/ }));
        expect(screen.getByRole("alert").textContent).toBe("Ya existe un producto con ese codigo.");
        expect(leerStorage(CLAVES.productos).length).toBe(30);
    });

    it("UPDATE: edita un producto desde el listado y cambia su imagen", () => {
        renderizarApp("/admin/productos");
        fireEvent.click(within(filaDe("Termo Stanley Classic 1 Litro")).getByTitle("Editar producto"));

        expect(screen.getByLabelText("Producto a editar").value).toBe("21");
        expect(screen.getByLabelText("Nombre").value).toBe("Termo Stanley Classic 1 Litro");

        escribir("Precio", "39990");
        escribir("Imagen (URL)", "https://cdn.ejemplo.cl/termo.png");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));

        expect(screen.getByRole("alert").textContent).toContain("actualizado correctamente");
        const termo = leerStorage(CLAVES.productos).find(p => p.id === 21);
        expect(termo.precio).toBe(39990);
        expect(termo.imagen).toBe("https://cdn.ejemplo.cl/termo.png");

        // Cambiar el producto en el select carga sus datos
        fireEvent.change(screen.getByLabelText("Producto a editar"), { target: { value: "1" } });
        expect(screen.getByLabelText("Codigo").value).toBe("CAL001");
    });

    it("DELETE: pide confirmacion (mock de window.confirm) antes de eliminar", () => {
        const confirmar = spyOn(window, "confirm").and.returnValue(false);
        renderizarApp("/admin/productos");

        fireEvent.click(within(filaDe("Sandalia Teva Hurricane XLT2")).getByTitle("Eliminar producto"));
        expect(confirmar).toHaveBeenCalledWith('Seguro que quieres eliminar "Sandalia Teva Hurricane XLT2"?');
        expect(document.querySelectorAll("tbody tr").length).toBe(30);

        confirmar.and.returnValue(true);
        fireEvent.click(within(filaDe("Sandalia Teva Hurricane XLT2")).getByTitle("Eliminar producto"));
        expect(document.querySelectorAll("tbody tr").length).toBe(29);
        expect(screen.getByRole("alert").textContent).toContain("eliminado");
        expect(leerStorage(CLAVES.productos).some(p => p.codigo === "CAL007")).toBeFalse();
    });

    it("el vendedor solo puede mirar: sin acciones ni acceso a crear", () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/productos");
        expect(screen.queryByTitle("Editar producto")).toBeNull();
        expect(screen.queryByText("Nuevo producto")).toBeNull();
    });

    it("el vendedor que intenta entrar a 'nuevo producto' vuelve al inicio del panel", () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/productos/nuevo");
        expect(screen.getByRole("heading", { name: "Panel de administracion" })).toBeTruthy();
        expect(screen.getByText("Tu cuenta no tiene permisos para entrar a esa seccion.")).toBeTruthy();
    });
});
