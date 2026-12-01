// ============================================================
// HikeShop - Entradas del blog
// Cada entrada se arma con bloques (parrafo, subtitulo, lista) para
// que un solo componente (BlogDetalle) pueda dibujar cualquier entrada.
// Las fotos estan en public/img/blogs. Son de Wikimedia Commons con licencia
// CC BY-SA, que exige mostrar el autor: por eso cada entrada tiene su credito.
// ============================================================

export const blogs = [
    {
        slug: "equipamiento-cerro-la-campana",
        etiqueta: "Equipamiento",
        titulo: "Con que equipamiento subir el Cerro La Campana",
        resumen: "Agua, capas y buen calzado: todo lo que tiene que ir en tu mochila para llegar a la cumbre que subio Charles Darwin en 1834 y volver sin problemas.",
        imagen: "img/blogs/cerro-la-campana.jpg",
        credito: { texto: "Carlos yo, CC BY-SA 4.0, Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Cerro_La_Campana,_Olmu%C3%A9_20211002.jpg" },
        bloques: [
            { tipo: "p", texto: "El Cerro La Campana, en el Parque Nacional La Campana (Region de Valparaiso), es uno de los ascensos mas populares de la zona central. Con cerca de 1.880 metros de altura, desde su cumbre se ven el oceano Pacifico y la Cordillera de los Andes con el Aconcagua. Charles Darwin lo subio en 1834 y una placa en la ruta recuerda su paso." },
            { tipo: "p", texto: "La ruta clasica es el Sendero Andinista, que parte en el sector Granizo de Olmue. Son cerca de 7 kilometros de ida y unos 1.400 metros de desnivel, asi que hay que calcular entre 7 y 9 horas en total. La parte alta tiene poca sombra y el ultimo tramo es de roca, donde vas a tener que apoyarte con las manos." },
            { tipo: "p", texto: "No es una ruta tecnica, pero si exigente. La mayoria de los problemas que se ven en el cerro no son por falta de estado fisico, sino por llevar poca agua, calzado inadecuado o salir demasiado tarde. Por eso armamos esta lista." },
            { tipo: "h2", texto: "Lo que tiene que ir en tu mochila" },
            {
                tipo: "ul", items: [
                    { destacado: "Calzado de trekking con buen agarre:", texto: "la bajada tiene mucha piedra suelta. Una zapatilla como la Salomon X Ultra 5 o la Merrell Moab 3 es suficiente." },
                    { destacado: "Mochila de dia de 20 a 30 litros:", texto: "comoda y ajustada al cuerpo, como la Osprey Talon 22." },
                    { destacado: "Entre 2 y 3 litros de agua por persona:", texto: "no hay fuentes de agua confiables en la ruta. Una bolsa de hidratacion te deja tomar agua sin detenerte." },
                    { destacado: "Bastones:", texto: "te ahorran las rodillas en los 1.400 metros de bajada." },
                    { destacado: "Ropa por capas:", texto: "primera capa tecnica para la subida y un polar o cortaviento para la cumbre, donde suele correr viento frio." },
                    { destacado: "Proteccion solar:", texto: "jockey o sombrero, lentes de sol y bloqueador factor 50." },
                    { destacado: "Linterna frontal:", texto: "por si la bajada se alarga y te pilla la tarde." },
                    { destacado: "Comida energetica:", texto: "frutos secos, fruta, sandwiches y algo dulce para la cumbre." },
                    { destacado: "Botiquin basico y celular cargado:", texto: "y avisale a alguien que ruta vas a hacer y a que hora piensas volver." }
                ]
            },
            { tipo: "h2", texto: "Consejos antes de ir" },
            {
                tipo: "ul", items: [
                    { texto: "Revisa en CONAF los horarios de ingreso y las condiciones del parque: en dias de calor extremo o riesgo de incendio pueden restringir el acceso." },
                    { texto: "Parte temprano. Subir con el sol de mediodia en la parte alta es lo que mas cansa." },
                    { texto: "Primavera y otoño son las mejores temporadas; en invierno puede haber nieve cerca de la cumbre." },
                    { texto: "Baja tu basura contigo y no salgas del sendero marcado." }
                ]
            },
            { tipo: "p", texto: "Si tienes dudas sobre que llevar, escribenos por la pagina de contacto y te ayudamos a armar tu mochila segun tu experiencia y la temporada." }
        ]
    },
    {
        slug: "base-torres-del-paine",
        etiqueta: "Guia de ruta",
        titulo: "Como subir a la Base de las Torres del Paine",
        resumen: "Tramos, tiempos, clima y equipo para llegar al mirador mas famoso de la Patagonia chilena y disfrutarlo sin sorpresas.",
        imagen: "img/blogs/base-torres-del-paine.jpg",
        credito: { texto: "AndrewDeAngelo, CC BY-SA 4.0, Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:TorresDelPaineOctober.jpg" },
        bloques: [
            { tipo: "p", texto: "El Mirador Base Torres es la postal mas conocida del Parque Nacional Torres del Paine, en la Region de Magallanes: una laguna glaciar a los pies de las tres torres de granito. Se puede hacer en un dia, pero es una caminata larga, de cerca de 20 kilometros ida y vuelta, unos 800 metros de desnivel y entre 8 y 10 horas de marcha." },
            { tipo: "p", texto: "El parque queda a unas dos horas de Puerto Natales. Desde ahi salen buses hacia la porteria Laguna Amarga, donde se combina con un traslado hasta el sector Central (Welcome Center), punto de partida del sendero." },
            { tipo: "h2", texto: "Antes de ir" },
            {
                tipo: "ul", items: [
                    { texto: "Compra tu entrada al parque con anticipacion en el sitio oficial de CONAF y lleva tu carnet o pasaporte." },
                    { texto: "Si piensas dormir en el Refugio Chileno o en un camping, reserva con meses de anticipacion: en temporada alta se llenan." },
                    { texto: "La mejor temporada va de octubre a abril. Fuera de esas fechas hay menos servicios y el clima es mas duro." },
                    { texto: "Los guardaparques pueden cerrar la parte alta por mal tiempo o fijar un horario limite para subir: respeta siempre sus indicaciones." }
                ]
            },
            { tipo: "h2", texto: "La ruta paso a paso" },
            {
                tipo: "ol", items: [
                    { destacado: "Sector Central a Refugio Chileno (2 a 2,5 horas):", texto: "subida constante por el valle del rio Ascencio. En el Paso de los Vientos las rafagas pueden ser muy fuertes, asi que asegura bien todo lo que lleves colgando." },
                    { destacado: "Refugio Chileno al inicio de la morrena (1,5 horas):", texto: "el tramo mas agradable, por un bosque de lengas siguiendo el rio y con subidas suaves." },
                    { destacado: "La morrena hasta el mirador (45 a 60 minutos):", texto: "la parte mas dura. Es una pendiente fuerte de roca y piedra suelta, donde los bastones y el buen calzado hacen toda la diferencia." }
                ]
            },
            { tipo: "p", texto: "La bajada se hace por el mismo camino. Guarda energia para ella: es donde mas se cansan las rodillas." },
            { tipo: "h2", texto: "El equipo que no puede faltar" },
            {
                tipo: "ul", items: [
                    { destacado: "Calzado impermeable con buen agarre:", texto: "botas como las Lowa Renegade EVO GTX o zapatillas Gore-Tex como las Salomon X Ultra 5." },
                    { destacado: "Chaqueta impermeable y cortaviento:", texto: "en la Patagonia puedes tener las cuatro estaciones en un mismo dia." },
                    { destacado: "Capa de abrigo:", texto: "un polar o una chaqueta aislante liviana para el mirador, donde se enfria rapido al detenerse." },
                    { destacado: "Gorro, guantes y primera capa:", texto: "incluso en pleno verano." },
                    { destacado: "Bastones:", texto: "casi indispensables en la morrena y en la bajada." },
                    { destacado: "Linterna frontal:", texto: "si duermes en Chileno y quieres ver el amanecer rojo sobre las torres, se sube de noche." },
                    { destacado: "Agua y comida:", texto: "hay esteros en el camino, pero parte con al menos 1,5 litros. Un termo con algo caliente es el mejor premio en la cumbre." },
                    { destacado: "Bloqueador y lentes de sol:", texto: "la radiacion UV en Magallanes es muy alta." }
                ]
            },
            { tipo: "p", texto: "Un ultimo recordatorio: en Torres del Paine esta prohibido hacer fuego y solo se puede usar cocinilla en las zonas habilitadas. El parque ya sufrio grandes incendios causados por visitantes, y cuidarlo depende de cada uno de nosotros." }
        ]
    }
];

export function buscarBlog(slug) {
    return blogs.find(blog => blog.slug === slug) || null;
}
