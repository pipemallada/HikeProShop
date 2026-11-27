// ============================================================
// Utilidades compartidas por las pruebas
// ============================================================

import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { FUTURO_ROUTER, Proveedores, RutasApp } from "../src/App";
import { CLAVES } from "../src/utils/storage";
import { USUARIOS, db, reiniciarApiFalsa, sesionDe } from "./apiFalsa";

export const ADMIN = USUARIOS.admin;
export const VENDEDOR = USUARIOS.vendedor;
export const CLIENTE = USUARIOS.cliente;
export { db };

// Navegador que nunca abrio la tienda y backend (falso) con los datos iniciales
export function limpiarStorage() {
    window.localStorage.clear();
    reiniciarApiFalsa();
}

// Prepara lo guardado en el navegador: sesion iniciada (con tokens) y carrito
export function prepararStorage({ sesion, carrito } = {}) {
    if (sesion) window.localStorage.setItem(CLAVES.sesion, JSON.stringify(sesionDe(sesion)));
    if (carrito) window.localStorage.setItem(CLAVES.carrito, JSON.stringify(carrito));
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

// Espera a que una condicion se cumpla (por ejemplo, que la API responda).
// waitFor reintenta solo si la funcion lanza un error, y expect de Jasmine no lanza
export function esperarQue(condicion) {
    return waitFor(() => {
        if (!condicion()) throw new Error("Todavia no se cumple la condicion");
    });
}
