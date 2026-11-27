import { useAuth } from "../../context/AuthContext";
import { useProductos } from "../../context/ProductosContext";

export default function AdminInicio() {
    const { usuarios } = useAuth();
    const { productos } = useProductos();
    const enCritico = productos.filter(producto => producto.stock <= producto.stockCritico).length;

    const datos = [
        { icono: "bi-box-seam", numero: productos.length, texto: "Productos en catalogo", id: "total-productos" },
        { icono: "bi-people", numero: usuarios.length, texto: "Usuarios registrados", id: "total-usuarios" },
        { icono: "bi-exclamation-triangle", numero: enCritico, texto: "Productos en stock critico", id: "total-criticos" }
    ];

    return (
        <>
            <section className="caja-vidrio p-4 mb-4">
                <h1 className="fw-bold">Panel de administracion</h1>
                <p className="mb-0">Desde aqui se gestiona el catalogo de productos y los usuarios del sistema.
                    Usa el menu de la izquierda para moverte entre las secciones.</p>
            </section>

            <section className="row g-4 mb-4">
                {datos.map(dato => (
                    <div className="col-12 col-md-4" key={dato.id}>
                        <div className="tarjeta-dato">
                            <i className={`bi ${dato.icono}`}></i>
                            <p className="numero mb-0" data-testid={dato.id}>{dato.numero}</p>
                            <p className="mb-0">{dato.texto}</p>
                        </div>
                    </div>
                ))}
            </section>

            <section className="caja-vidrio p-4">
                <h2 className="h4 fw-bold">Roles del sistema</h2>
                <ul>
                    <li><strong>Administrador:</strong> tiene acceso total al sistema.</li>
                    <li><strong>Vendedor:</strong> solo puede ver el listado de productos y de usuarios.</li>
                    <li><strong>Cliente:</strong> solo puede acceder a la tienda.</li>
                </ul>
            </section>
        </>
    );
}
