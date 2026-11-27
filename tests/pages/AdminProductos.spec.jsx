import { fireEvent, screen, within } from "@testing-library/react";
import { ADMIN, VENDEDOR, db, limpiarStorage, prepararStorage, renderizarApp } from "../helpers";

function escribir(etiqueta, valor) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

const filaDe = async nombre => (await screen.findByText(nombre)).closest("tr");

describe("Panel de administracion: CRUD de productos", () => {

    beforeEach(() => {
        limpiarStorage();
        prepararStorage({ sesion: ADMIN });
    });

    it("READ: lista los 30 productos de la API con ver, editar y eliminar", async () => {
        renderizarApp("/admin/productos");
        expect(within(await filaDe("Cocinilla Jetboil Flash")).getByTitle("Stock critico")).toBeTruthy();
        expect(document.querySelectorAll("tbody tr").length).toBe(30);
        expect(screen.getAllByTitle("Editar producto").length).toBe(30);
        expect(screen.getAllByTitle("Ver detalle").length).toBe(30);
    });

    it("CREATE: crea un producto con imagen por URL y muestra la vista previa", async () => {
        renderizarApp("/admin/productos/nuevo");
        await screen.findByRole("option", { name: "Equipamiento" });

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
        expect(screen.getByRole("button", { name: /Guardando/ }).disabled).toBeTrue();
        expect(await screen.findByText("Producto guardado correctamente.")).toBeTruthy();
        // El formulario queda limpio para cargar otro
        expect(screen.getByLabelText("Codigo").value).toBe("");

        expect(db.productos.find(p => p.codigo === "EQU008")).toEqual(jasmine.objectContaining({
            id: 31, imagen: "https://cdn.ejemplo.cl/casco.jpg", categoria: "Equipamiento", tipo: "Casco", stock: 6, stockCritico: 2
        }));
    });

    it("CREATE: no envia si faltan datos y muestra el 409 si el codigo ya existe", async () => {
        renderizarApp("/admin/productos/nuevo");
        await screen.findByRole("option", { name: "Calzado" });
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
        expect(await screen.findByText("Ya existe un producto con ese codigo.")).toBeTruthy();
        expect(db.productos.length).toBe(30);
    });

    it("UPDATE: edita un producto desde el listado y cambia su imagen", async () => {
        renderizarApp("/admin/productos");
        fireEvent.click(within(await filaDe("Termo Stanley Classic 1 Litro")).getByTitle("Editar producto"));

        expect(screen.getByLabelText("Producto a editar").value).toBe("21");
        expect(screen.getByLabelText("Nombre").value).toBe("Termo Stanley Classic 1 Litro");

        escribir("Precio", "39990");
        escribir("Imagen (URL)", "https://cdn.ejemplo.cl/termo.png");
        fireEvent.click(screen.getByRole("button", { name: /Guardar cambios/ }));

        expect(await screen.findByText(/actualizado correctamente/)).toBeTruthy();
        const termo = db.productos.find(p => p.id === 21);
        expect(termo.precio).toBe(39990);
        expect(termo.imagen).toBe("https://cdn.ejemplo.cl/termo.png");

        // Cambiar el producto en el select carga sus datos
        fireEvent.change(screen.getByLabelText("Producto a editar"), { target: { value: "1" } });
        expect(screen.getByLabelText("Codigo").value).toBe("CAL001");
    });

    it("DELETE: pide confirmacion (mock de window.confirm) antes de eliminar", async () => {
        const confirmar = spyOn(window, "confirm").and.returnValue(false);
        renderizarApp("/admin/productos");

        fireEvent.click(within(await filaDe("Sandalia Teva Hurricane XLT2")).getByTitle("Eliminar producto"));
        expect(confirmar).toHaveBeenCalledWith('Seguro que quieres eliminar "Sandalia Teva Hurricane XLT2"?');
        expect(db.productos.length).toBe(30);

        confirmar.and.returnValue(true);
        fireEvent.click(within(await filaDe("Sandalia Teva Hurricane XLT2")).getByTitle("Eliminar producto"));
        expect(await screen.findByText(/eliminado/)).toBeTruthy();
        expect(document.querySelectorAll("tbody tr").length).toBe(29);
        expect(db.productos.some(p => p.codigo === "CAL007")).toBeFalse();
    });

    it("muestra el detalle de un producto dentro del panel", async () => {
        renderizarApp("/admin/productos/23");
        expect(await screen.findByRole("heading", { name: "Cocinilla Jetboil Flash" })).toBeTruthy();
        expect(screen.getByText("Producto en stock critico")).toBeTruthy();
        expect(screen.getByRole("link", { name: "Editar" }).getAttribute("href")).toBe("/admin/productos/editar/23");
    });

    it("el vendedor solo ve la lista y el detalle: sin editar, eliminar ni crear", async () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/productos");
        await filaDe("Cocinilla Jetboil Flash");
        expect(screen.getAllByTitle("Ver detalle").length).toBe(30);
        expect(screen.queryByTitle("Editar producto")).toBeNull();
        expect(screen.queryByText("Nuevo producto")).toBeNull();

        fireEvent.click(screen.getAllByTitle("Ver detalle")[0]);
        expect(await screen.findByText("Detalle del producto.")).toBeTruthy();
        expect(screen.queryByRole("link", { name: "Editar" })).toBeNull();
    });

    it("el vendedor que intenta entrar a 'nuevo producto' vuelve al inicio del panel", async () => {
        prepararStorage({ sesion: VENDEDOR });
        renderizarApp("/admin/productos/nuevo");
        expect(screen.getByRole("heading", { name: "Panel de administracion" })).toBeTruthy();
        expect(screen.getByText("Tu cuenta no tiene permisos para entrar a esa seccion.")).toBeTruthy();
        await screen.findByTestId("total-productos");
    });
});
