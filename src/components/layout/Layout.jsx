import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AvisoRuta from "./AvisoRuta";

// Estructura comun de la tienda: navbar, contenido de la ruta y footer
export default function Layout() {
    const { pathname } = useLocation();

    // Cada pagina nueva parte desde arriba
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <Navbar />
            {/* La key hace que la animacion de entrada se repita en cada pagina */}
            <main className="container my-4" key={pathname}>
                <AvisoRuta />
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
