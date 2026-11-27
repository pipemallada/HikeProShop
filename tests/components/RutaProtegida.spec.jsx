import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider } from "../../src/context/AuthContext";
import RutaProtegida from "../../src/components/RutaProtegida";
import { FUTURO_ROUTER } from "../../src/App";
import { ADMIN_INICIAL, CLIENTE, VENDEDOR, limpiarStorage, prepararStorage } from "../helpers";

// Pagina de destino que muestra el aviso recibido en la redireccion
function Destino({ nombre }) {
    const { state } = useLocation();
    return <p>{nombre} {state && state.aviso}</p>;
}

function montar(roles, ruta = "/privado") {
    render(
        <MemoryRouter initialEntries={[ruta]} future={FUTURO_ROUTER}>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<Destino nombre="inicio" />} />
                    <Route path="/login" element={<Destino nombre="login" />} />
                    <Route path="/admin" element={<Destino nombre="panel" />} />
                    <Route path="/privado" element={<RutaProtegida roles={roles}><p>contenido privado</p></RutaProtegida>} />
                </Routes>
            </AuthProvider>
        </MemoryRouter>
    );
}

describe("RutaProtegida", () => {

    beforeEach(limpiarStorage);

    it("sin sesion envia al login con un aviso", () => {
        montar(["Administrador"]);
        expect(screen.getByText(/login Debes iniciar sesion/)).toBeTruthy();
    });

    it("un cliente no entra al panel y vuelve al inicio", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL, CLIENTE], sesion: CLIENTE });
        montar(["Administrador", "Vendedor"]);
        expect(screen.getByText(/inicio Tu cuenta no tiene permisos/)).toBeTruthy();
    });

    it("un vendedor no entra a una seccion solo para administradores", () => {
        prepararStorage({ usuarios: [ADMIN_INICIAL, VENDEDOR], sesion: VENDEDOR });
        montar(["Administrador"]);
        expect(screen.getByText(/panel Tu cuenta no tiene permisos/)).toBeTruthy();
    });

    it("el administrador ve el contenido protegido", () => {
        prepararStorage({ sesion: ADMIN_INICIAL });
        montar(["Administrador"]);
        expect(screen.getByText("contenido privado")).toBeTruthy();
    });
});
