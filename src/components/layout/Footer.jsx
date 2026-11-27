import { Link } from "react-router-dom";
import { ENLACES } from "./Navbar";

export default function Footer() {
    return (
        <footer className="footer-hike text-center p-4 mt-5">
            <p className="mb-1 fw-bold"><i className="bi bi-compass-fill me-1"></i> HikeShop</p>
            <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-3 mb-2">
                {ENLACES.map(enlace => (
                    <li key={enlace.ruta}><Link to={enlace.ruta}>{enlace.texto}</Link></li>
                ))}
            </ul>
            <p className="mb-0">&copy; 2026 HikeShop. Tienda de trekking, montañismo y outdoor.</p>
        </footer>
    );
}
