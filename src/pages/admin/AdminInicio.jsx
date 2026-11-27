import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useProductos } from "../../context/ProductosContext";
import * as api from "../../services/api";

export default function AdminInicio() {
    const { usuarios, esAdmin } = useAuth();
    const { productos } = useProductos();
    const [boletas, setBoletas] = useState(null);

    useEffect(() => {
        api.listarBoletas().then(setBoletas).catch(() => setBoletas([]));
    }, []);

    const enCritico = productos.filter(producto => producto.stock <= producto.stockCritico).length;

    const datos = [
        { icono: "bi-box-seam", numero: productos.length, texto: "Productos en catalogo", id: "total-productos" },
        { icono: "bi-exclamation-triangle", numero: enCritico, texto: "Productos en stock critico", id: "total-criticos" },
        { icono: "bi-receipt", numero: boletas ? boletas.length : "...", texto: "Boletas emitidas", id: "total-boletas" }
    ];
    if (esAdmin) datos.push({ icono: "bi-people", numero: usuarios.length, texto: "Usuarios registrados", id: "total-usuarios" });

    return (
        <>
            <section className="caja-vidrio p-4 mb-4">
                <h1 className="fw-bold">Panel de administracion</h1>
                <p className="mb-0">
                    {esAdmin
                        ? "Desde aqui se gestiona el catalogo de productos, los usuarios y las boletas de la tienda."
                        : "Desde aqui puedes revisar los productos de la tienda y las boletas emitidas."}
                    {" "}Usa el menu de la izquierda para moverte entre las secciones.
                </p>
            </section>

            <section className="row g-4 mb-4">
                {datos.map(dato => (
                    <div className={`col-12 col-md-6 ${esAdmin ? "col-xl-3" : "col-xl-4"}`} key={dato.id}>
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
                <ul className="mb-0">
                    <li><strong>Administrador:</strong> tiene acceso total al sistema.</li>
                    <li><strong>Vendedor:</strong> puede ver la lista y el detalle de los productos y de las boletas.</li>
                    <li><strong>Cliente:</strong> solo puede acceder a la tienda.</li>
                </ul>
            </section>
        </>
    );
}
