// ============================================================
// HikeShop - Datos de prueba
// Copia del catalogo que carga el backend (datos-iniciales.json).
// Solo lo usa la API falsa de las pruebas: la tienda real lee todo desde la API.
// ============================================================

export const productosIniciales = [

    // ---------- CALZADO ----------
    {
        id: 1,
        codigo: "CAL001",
        nombre: "Zapatilla Salomon X Ultra 5 GTX",
        categoria: "Calzado",
        tipo: "Zapatilla de Trekking",
        descripcion: "Zapatilla de trekking liviana con membrana Gore-Tex impermeable y suela Contagrip que agarra bien en roca y tierra suelta. Ideal para salidas de dia y travesias cortas.",
        precio: 159990,
        stock: 14,
        stockCritico: 4,
        imagen: "img/productos/CAL001.jpg"
    },
    {
        id: 2,
        codigo: "CAL002",
        nombre: "Zapatilla Merrell Moab 3 Waterproof",
        categoria: "Calzado",
        tipo: "Zapatilla de Trekking",
        descripcion: "Un clasico del trekking: comoda desde el primer uso, con membrana impermeable, puntera reforzada y suela Vibram para senderos de todo tipo.",
        precio: 119990,
        stock: 18,
        stockCritico: 5,
        imagen: "img/productos/CAL002.jpg"
    },
    {
        id: 3,
        codigo: "CAL003",
        nombre: "Zapatilla La Sportiva Bushido III",
        categoria: "Calzado",
        tipo: "Zapatilla de Trail Running",
        descripcion: "Zapatilla de trail running precisa y estable, pensada para terreno tecnico, pedreros y bajadas rapidas en la montaña.",
        precio: 149990,
        stock: 9,
        stockCritico: 3,
        imagen: "img/productos/CAL003.jpg"
    },
    {
        id: 4,
        codigo: "CAL004",
        nombre: "Bota Lowa Renegade EVO GTX Mid",
        categoria: "Calzado",
        tipo: "Bota de Trekking",
        descripcion: "Bota de caña media con Gore-Tex, gran soporte de tobillo y suela Vibram. Pensada para travesias de varios dias cargando mochila.",
        precio: 219990,
        stock: 7,
        stockCritico: 2,
        imagen: "img/productos/CAL004.jpg"
    },
    {
        id: 5,
        codigo: "CAL005",
        nombre: "Bota Scarpa Mont Blanc Pro GTX",
        categoria: "Calzado",
        tipo: "Bota de Alta Montaña",
        descripcion: "Bota tecnica de alta montaña, aislada y compatible con crampones automaticos. Para ascensiones en nieve y hielo sobre los 4.000 metros.",
        precio: 469990,
        stock: 2,
        stockCritico: 2,
        imagen: "img/productos/CAL005.jpg"
    },
    {
        id: 6,
        codigo: "CAL006",
        nombre: "Bota Columbia Newton Ridge Plus II WP",
        categoria: "Calzado",
        tipo: "Bota de Trekking",
        descripcion: "Bota de trekking impermeable de cuero y malla, con buena amortiguacion y precio accesible para quienes se inician en el cerro.",
        precio: 89990,
        stock: 16,
        stockCritico: 4,
        imagen: "img/productos/CAL006.jpg"
    },
    {
        id: 7,
        codigo: "CAL007",
        nombre: "Sandalia Teva Hurricane XLT2",
        categoria: "Calzado",
        tipo: "Sandalia Outdoor",
        descripcion: "Sandalia de secado rapido con correas ajustables, perfecta para cruzar rios y descansar los pies en el campamento.",
        precio: 54990,
        stock: 20,
        stockCritico: 5,
        imagen: "img/productos/CAL007.jpg"
    },

    // ---------- VESTUARIO ----------
    {
        id: 8,
        codigo: "VES001",
        nombre: "Pantalon Columbia Silver Ridge Utility Convertible",
        categoria: "Vestuario",
        tipo: "Pantalon",
        descripcion: "Pantalon desmontable que se convierte en short, de secado rapido y con proteccion solar UPF 50. Muy practico para los dias de calor en el cerro.",
        precio: 54990,
        stock: 22,
        stockCritico: 6,
        imagen: "img/productos/VES001.jpg"
    },
    {
        id: 9,
        codigo: "VES002",
        nombre: "Pantalon The North Face Basin Convertible",
        categoria: "Vestuario",
        tipo: "Pantalon",
        descripcion: "Pantalon de trekking elasticado y resistente a la abrasion, con tratamiento repelente al agua y bolsillos con cierre.",
        precio: 69990,
        stock: 15,
        stockCritico: 4,
        imagen: "img/productos/VES002.jpg"
    },
    {
        id: 10,
        codigo: "VES003",
        nombre: "Chaqueta Patagonia Torrentshell 3L",
        categoria: "Vestuario",
        tipo: "Chaqueta Impermeable",
        descripcion: "Chaqueta impermeable y respirable de tres capas, con capucha ajustable y ventilaciones bajo los brazos. Tu escudo contra la lluvia y el viento.",
        precio: 159990,
        stock: 10,
        stockCritico: 3,
        imagen: "img/productos/VES003.jpg"
    },
    {
        id: 11,
        codigo: "VES004",
        nombre: "Chaqueta The North Face ThermoBall",
        categoria: "Vestuario",
        tipo: "Chaqueta Aislante",
        descripcion: "Chaqueta con aislamiento sintetico que abriga incluso humeda. Liviana y compresible, cabe en un bolsillo de la mochila.",
        precio: 179990,
        stock: 8,
        stockCritico: 2,
        imagen: "img/productos/VES004.jpg"
    },
    {
        id: 12,
        codigo: "VES005",
        nombre: "Polar Lippi Paicavi Therm-Pro",
        categoria: "Vestuario",
        tipo: "Polar",
        descripcion: "Polar de abrigo intermedio, suave y transpirable. Funciona como segunda capa en la montaña o como chaqueta liviana en la ciudad.",
        precio: 49990,
        stock: 19,
        stockCritico: 5,
        imagen: "img/productos/VES005.jpg"
    },
    {
        id: 13,
        codigo: "VES006",
        nombre: "Primera Capa Icebreaker 200 Oasis Merino",
        categoria: "Vestuario",
        tipo: "Primera Capa",
        descripcion: "Polera termica de manga larga en lana merino: regula la temperatura, seca rapido y no guarda olores despues de varios dias de uso.",
        precio: 79990,
        stock: 12,
        stockCritico: 3,
        imagen: "img/productos/VES006.jpg"
    },
    {
        id: 14,
        codigo: "VES007",
        nombre: "Calcetines Darn Tough Hiker Micro Crew",
        categoria: "Vestuario",
        tipo: "Calcetines",
        descripcion: "Calcetines de lana merino con amortiguacion media, pensados para evitar ampollas en jornadas largas de caminata.",
        precio: 24990,
        stock: 40,
        stockCritico: 10,
        imagen: "img/productos/VES007.jpg"
    },
    {
        id: 15,
        codigo: "VES008",
        nombre: "Guantes Black Diamond Midweight Softshell",
        categoria: "Vestuario",
        tipo: "Guantes",
        descripcion: "Guantes softshell cortaviento con palma reforzada, ideales para usar bastones, hacer trepadas cortas y enfrentar mañanas frias.",
        precio: 34990,
        stock: 3,
        stockCritico: 3,
        imagen: "img/productos/VES008.jpg"
    },

    // ---------- CAMPING ----------
    {
        id: 16,
        codigo: "CAM001",
        nombre: "Carpa MSR Hubba Hubba LT 2",
        categoria: "Camping",
        tipo: "Carpa",
        descripcion: "Carpa ultraliviana para dos personas, de doble pared y montaje rapido. Dos puertas y dos absides para guardar mochilas y botas.",
        precio: 449990,
        stock: 4,
        stockCritico: 2,
        imagen: "img/productos/CAM001.jpg"
    },
    {
        id: 17,
        codigo: "CAM002",
        nombre: "Carpa Coleman Sundome 4 Personas",
        categoria: "Camping",
        tipo: "Carpa",
        descripcion: "Carpa familiar para cuatro personas, facil de armar y con buena ventilacion. Ideal para acampar en zonas habilitadas.",
        precio: 99990,
        stock: 11,
        stockCritico: 3,
        imagen: "img/productos/CAM002.jpg"
    },
    {
        id: 18,
        codigo: "CAM003",
        nombre: "Carpa Naturehike Cloud Up UL 2",
        categoria: "Camping",
        tipo: "Carpa",
        descripcion: "Carpa liviana para dos personas con muy buena relacion entre precio y peso. Buena opcion para tus primeras travesias.",
        precio: 139990,
        stock: 6,
        stockCritico: 2,
        imagen: "img/productos/CAM003.jpg"
    },
    {
        id: 19,
        codigo: "CAM004",
        nombre: "Saco de Dormir Marmot Trestles Elite Eco 20",
        categoria: "Camping",
        tipo: "Saco de Dormir",
        descripcion: "Saco de dormir tipo momia con relleno sintetico y temperatura de confort cercana a los 0 °C. Para noches frias de primavera y verano en la cordillera.",
        precio: 129990,
        stock: 9,
        stockCritico: 3,
        imagen: "img/productos/CAM004.jpg"
    },
    {
        id: 20,
        codigo: "CAM005",
        nombre: "Colchoneta Therm-a-Rest NeoAir XLite NXT",
        categoria: "Camping",
        tipo: "Colchoneta",
        descripcion: "Colchoneta inflable ultraliviana con alto aislamiento del suelo. Se guarda del tamaño de una botella y mejora mucho el descanso.",
        precio: 219990,
        stock: 5,
        stockCritico: 2,
        imagen: "img/productos/CAM005.jpg"
    },
    {
        id: 21,
        codigo: "CAM006",
        nombre: "Termo Stanley Classic 1 Litro",
        categoria: "Camping",
        tipo: "Termo",
        descripcion: "Termo de acero inoxidable que mantiene el agua caliente por horas. El compañero infaltable para el mate o el cafe en la cumbre.",
        precio: 44990,
        stock: 25,
        stockCritico: 6,
        imagen: "img/productos/CAM006.jpg"
    },
    {
        id: 22,
        codigo: "CAM007",
        nombre: "Termo Hydro Flask 32 oz Wide Mouth",
        categoria: "Camping",
        tipo: "Termo",
        descripcion: "Botella termica de boca ancha que mantiene tus bebidas frias o calientes durante todo el dia y es facil de rellenar.",
        precio: 49990,
        stock: 18,
        stockCritico: 5,
        imagen: "img/productos/CAM007.jpg"
    },
    {
        id: 23,
        codigo: "CAM008",
        nombre: "Cocinilla Jetboil Flash",
        categoria: "Camping",
        tipo: "Cocinilla",
        descripcion: "Sistema de coccion compacto que hierve medio litro de agua en pocos minutos. Incluye olla aislada y encendido piezoelectrico.",
        precio: 139990,
        stock: 1,
        stockCritico: 1,
        imagen: "img/productos/CAM008.jpg"
    },

    // ---------- EQUIPAMIENTO ----------
    {
        id: 24,
        codigo: "EQU001",
        nombre: "Mochila Osprey Atmos AG LT 65",
        categoria: "Equipamiento",
        tipo: "Mochila",
        descripcion: "Mochila de travesia de 65 litros con espaldar ventilado Anti-Gravity, cinturon ajustable y multiples accesos. Para rutas de varios dias.",
        precio: 299990,
        stock: 6,
        stockCritico: 2,
        imagen: "img/productos/EQU001.jpg"
    },
    {
        id: 25,
        codigo: "EQU002",
        nombre: "Mochila Deuter Aircontact Core 50+10",
        categoria: "Equipamiento",
        tipo: "Mochila",
        descripcion: "Mochila de 50 litros ampliable a 60, con espaldar regulable y gran comodidad al cargar peso. Muy buena para circuitos como el W o el O.",
        precio: 229990,
        stock: 8,
        stockCritico: 2,
        imagen: "img/productos/EQU002.jpg"
    },
    {
        id: 26,
        codigo: "EQU003",
        nombre: "Mochila Osprey Talon 22",
        categoria: "Equipamiento",
        tipo: "Mochila de Dia",
        descripcion: "Mochila de dia de 22 litros, liviana y ajustada al cuerpo, con porta bastones y espacio para bolsa de hidratacion.",
        precio: 99990,
        stock: 14,
        stockCritico: 4,
        imagen: "img/productos/EQU003.jpg"
    },
    {
        id: 27,
        codigo: "EQU004",
        nombre: "Bastones Black Diamond Trail Cork",
        categoria: "Equipamiento",
        tipo: "Bastones",
        descripcion: "Par de bastones telescopicos de aluminio con mangos de corcho. Reducen el impacto en las rodillas en las bajadas largas.",
        precio: 89990,
        stock: 12,
        stockCritico: 3,
        imagen: "img/productos/EQU004.jpg"
    },
    {
        id: 28,
        codigo: "EQU005",
        nombre: "Bastones Leki Makalu FX Carbon",
        categoria: "Equipamiento",
        tipo: "Bastones",
        descripcion: "Bastones plegables de carbono, muy livianos y rigidos, que se guardan facilmente en la mochila cuando no los necesitas.",
        precio: 159990,
        stock: 5,
        stockCritico: 2,
        imagen: "img/productos/EQU005.jpg"
    },
    {
        id: 29,
        codigo: "EQU006",
        nombre: "Linterna Frontal Petzl Actik Core",
        categoria: "Equipamiento",
        tipo: "Linterna Frontal",
        descripcion: "Linterna frontal recargable de 600 lumenes con luz roja. Indispensable para partir de madrugada o volver cuando se hace de noche.",
        precio: 69990,
        stock: 20,
        stockCritico: 5,
        imagen: "img/productos/EQU006.jpg"
    },
    {
        id: 30,
        codigo: "EQU007",
        nombre: "Bolsa de Hidratacion CamelBak Crux 3L",
        categoria: "Equipamiento",
        tipo: "Hidratacion",
        descripcion: "Deposito de hidratacion de 3 litros con valvula de mordida y apertura rapida. Toma agua sin detenerte ni sacarte la mochila.",
        precio: 39990,
        stock: 17,
        stockCritico: 4,
        imagen: "img/productos/EQU007.jpg"
    }

];

// Categorias de la tienda: el slug se usa en la URL (/productos/calzado)
export const categorias = [
    { slug: "calzado", nombre: "Calzado", icono: "bi-person-walking",
        descripcion: "Zapatillas de trekking, botas de montaña y sandalias para cada tipo de terreno.",
        resumen: "Zapatillas de trekking, botas de montaña y sandalias." },
    { slug: "vestuario", nombre: "Vestuario", icono: "bi-thermometer-snow",
        descripcion: "Pantalones, chaquetas, primeras capas, polares y accesorios para vestirte por capas.",
        resumen: "Pantalones, chaquetas, primeras capas, polares y guantes." },
    { slug: "camping", nombre: "Camping", icono: "bi-tree-fill",
        descripcion: "Carpas, sacos de dormir, colchonetas, termos y cocinillas para tus noches en la montaña.",
        resumen: "Carpas, sacos de dormir, colchonetas, termos y cocinillas." },
    { slug: "equipamiento", nombre: "Equipamiento", icono: "bi-backpack2-fill",
        descripcion: "Mochilas, bastones, linternas frontales e hidratacion para salir preparado al cerro.",
        resumen: "Mochilas, bastones, linternas frontales e hidratacion." }
];
