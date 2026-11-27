// ============================================================
// Utilidades compartidas por las pruebas
// ============================================================

import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { FUTURO_ROUTER, Proveedores, RutasApp } from "../src/App";
import { ADMIN_INICIAL } from "../src/context/AuthContext";
import { CLAVES } from "../src/utils/storage";

export const CLIENTE = {
    run: "212345679", nombre: "Camila", apellidos: "Rojas Soto", correo: "camila@gmail.com", clave: "clave1",
    fechaNacimiento: "", tipo: "Cliente", region: "Región de Valparaíso", comuna: "Viña del Mar", direccion: "Calle 1"
};

export const VENDEDOR = {
    ...CLIENTE, run: "111111111", nombre: "Victor", correo: "victor@duoc.cl", tipo: "Vendedor"
};

export { ADMIN_INICIAL };

// Deja localStorage como en un navegador que nunca abrio la tienda
export function limpiarStorage() {
    window.localStorage.clear();
}

// Prepara el estado guardado (usuarios, sesion, carrito) antes de renderizar
export function prepararStorage({ usuarios, sesion, carrito, productos } = {}) {
    if (usuarios) window.localStorage.setItem(CLAVES.usuarios, JSON.stringify(usuarios));
    if (sesion) window.localStorage.setItem(CLAVES.usuarioActivo, JSON.stringify(sesion));
    if (carrito) window.localStorage.setItem(CLAVES.carrito, JSON.stringify(carrito));
    if (productos) window.localStorage.setItem(CLAVES.productos, JSON.stringify(productos));
}

// Renderiza la aplicacion completa en una ruta (MemoryRouter en vez de BrowserRouter)
export function renderizarApp(ruta = "/") {
    return render(
        <MemoryRouter initialEntries={[ruta]} future={FUTURO_ROUTER}>
            <Proveedores>
                <RutasApp />
            </Proveedores>
        </MemoryRouter>
    );
}

// Renderiza un componente suelto con los contextos y el router disponibles
export function renderizarConProveedores(componente, ruta = "/") {
    return render(
        <MemoryRouter initialEntries={[ruta]} future={FUTURO_ROUTER}>
            <Proveedores>{componente}</Proveedores>
        </MemoryRouter>
    );
}

export function leerStorage(clave) {
    return JSON.parse(window.localStorage.getItem(clave));
}
