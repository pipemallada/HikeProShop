const DIFERENCIAS = [
    "Asesoria gratuita para elegir el equipo segun tu ruta, la temporada y tu experiencia.",
    "Guias practicas en nuestro blog sobre rutas chilenas como La Campana y Torres del Paine.",
    "Garantia oficial de 12 meses en todo el catalogo.",
    "Despacho a todo Chile en 48 horas habiles y retiro en tienda en Providencia.",
    "Pago con debito, credito y hasta en 6 cuotas."
];

export default function Nosotros() {
    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold"><i className="bi bi-people-fill me-3"></i>Sobre HikeShop</h1>
                <p className="mb-0">Quienes somos y quien esta detras de la tienda.</p>
            </section>

            <section className="caja-vidrio p-4 mb-4">
                <h2 className="h3 fw-bold">La tienda</h2>
                <p>HikeShop es una tienda chilena dedicada al trekking y al montañismo. Nacio el año 2025 de
                    las ganas de encontrar, en un solo lugar, el equipo que usamos todos los fines de semana
                    en los cerros de la zona central, y hoy es una tienda en linea con despacho a todo el pais.</p>
                <p>Trabajamos con cuatro lineas de productos: calzado, vestuario, camping y equipamiento.
                    Todo lo que vendemos es nuevo, de marcas reconocidas y con garantia oficial del fabricante.</p>

                <h2 className="h3 fw-bold mt-4">Nuestra mision</h2>
                <p>Que cualquier persona pueda salir a la montaña con el equipo adecuado para su ruta, sin
                    gastar de mas y sabiendo exactamente para que sirve cada cosa que lleva en la mochila.</p>

                <h2 className="h3 fw-bold mt-4">Nuestra vision</h2>
                <p>Ser la tienda outdoor mas recomendada de Chile por su asesoria honesta, su conocimiento
                    de las rutas del pais y su compromiso con una montaña limpia y segura.</p>

                <h2 className="h3 fw-bold mt-4">En que nos diferenciamos</h2>
                <ul>
                    {DIFERENCIAS.map(texto => <li key={texto}>{texto}</li>)}
                </ul>
            </section>

            <section className="mb-4">
                <h2 className="titulo-seccion">Desarrollo del sitio</h2>
                <div className="row g-4 justify-content-center">
                    <div className="col-12 col-md-8 col-lg-5">
                        <div className="card-categoria">
                            <i className="bi bi-code-slash"></i>
                            <h3>Luis Felipe Mallada</h3>
                            <p className="mb-1"><strong>Desarrollador Full Stack</strong></p>
                            <p className="mb-0">Diseño y desarrollo completo del sitio: migracion a React, componentes,
                                manejo de estado con Context y localStorage, catalogo, carrito de compras, validacion
                                de formularios, panel de administracion y pruebas unitarias con Jasmine y Karma.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
