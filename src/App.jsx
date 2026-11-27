import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProductosProvider } from "./context/ProductosContext";
import { CarritoProvider } from "./context/CarritoContext";
import Layout from "./components/layout/Layout";
import AdminLayout from "./components/admin/AdminLayout";
import RutaProtegida from "./components/RutaProtegida";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import ProductoDetalle from "./pages/ProductoDetalle";
import Nosotros from "./pages/Nosotros";
import Blogs from "./pages/Blogs";
import BlogDetalle from "./pages/BlogDetalle";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Carrito from "./pages/Carrito";
import NoEncontrado from "./pages/NoEncontrado";
import AdminInicio from "./pages/admin/AdminInicio";
import AdminProductos from "./pages/admin/AdminProductos";
import AdminProductoNuevo from "./pages/admin/AdminProductoNuevo";
import AdminProductoEditar from "./pages/admin/AdminProductoEditar";
import AdminProductoDetalle from "./pages/admin/AdminProductoDetalle";
import AdminUsuarios from "./pages/admin/AdminUsuarios";
import AdminUsuarioNuevo from "./pages/admin/AdminUsuarioNuevo";
import AdminUsuarioEditar from "./pages/admin/AdminUsuarioEditar";
import AdminBoletas from "./pages/admin/AdminBoletas";
import AdminBoletaDetalle from "./pages/admin/AdminBoletaDetalle";

// Opciones de React Router v7 activadas desde ya (evita avisos en consola)
export const FUTURO_ROUTER = { v7_startTransition: true, v7_relativeSplatPath: true };

const PERSONAL = ["Administrador", "Vendedor"];
const SOLO_ADMIN = ["Administrador"];

// Proveedores de estado global. El carrito va dentro de productos porque
// necesita conocer precios y stock
export function Proveedores({ children }) {
    return (
        <AuthProvider>
            <ProductosProvider>
                <CarritoProvider>{children}</CarritoProvider>
            </ProductosProvider>
        </AuthProvider>
    );
}

const soloAdmin = elemento => <RutaProtegida roles={SOLO_ADMIN}>{elemento}</RutaProtegida>;

export function RutasApp() {
    return (
        <Routes>
            {/* Tienda */}
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="productos" element={<Catalogo />} />
                <Route path="productos/:categoria" element={<Catalogo />} />
                <Route path="producto/:id" element={<ProductoDetalle />} />
                <Route path="nosotros" element={<Nosotros />} />
                <Route path="blogs" element={<Blogs />} />
                <Route path="blogs/:slug" element={<BlogDetalle />} />
                <Route path="contacto" element={<Contacto />} />
                <Route path="login" element={<Login />} />
                <Route path="carrito" element={<Carrito />} />
                <Route path="*" element={<NoEncontrado />} />
            </Route>

            {/* Panel: Administrador y Vendedor. El Vendedor solo ve productos y boletas */}
            <Route path="admin" element={<RutaProtegida roles={PERSONAL}><AdminLayout /></RutaProtegida>}>
                <Route index element={<AdminInicio />} />
                <Route path="productos" element={<AdminProductos />} />
                <Route path="productos/nuevo" element={soloAdmin(<AdminProductoNuevo />)} />
                <Route path="productos/editar" element={soloAdmin(<AdminProductoEditar />)} />
                <Route path="productos/editar/:id" element={soloAdmin(<AdminProductoEditar />)} />
                <Route path="productos/:id" element={<AdminProductoDetalle />} />
                <Route path="boletas" element={<AdminBoletas />} />
                <Route path="boletas/:id" element={<AdminBoletaDetalle />} />
                <Route path="usuarios" element={soloAdmin(<AdminUsuarios />)} />
                <Route path="usuarios/nuevo" element={soloAdmin(<AdminUsuarioNuevo />)} />
                <Route path="usuarios/editar" element={soloAdmin(<AdminUsuarioEditar />)} />
                <Route path="usuarios/editar/:run" element={soloAdmin(<AdminUsuarioEditar />)} />
            </Route>
        </Routes>
    );
}

export default function App() {
    return (
        <Proveedores>
            <RutasApp />
        </Proveedores>
    );
}
