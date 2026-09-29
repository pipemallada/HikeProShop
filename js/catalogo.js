// ============================================================
// HikeShop - Listado de productos y renderizado del catálogo
// El campo "imagen" queda vacío a propósito: las fotos se
// agregan manualmente después (ej: "img/productos/salomon-x-ultra.jpg")
// ============================================================

const productosHike = [

    // ---------- CALZADO ----------
    {
        id: 1,
        codigo: "CAL001",
        nombre: "Zapatilla Salomon X Ultra 4 GTX",
        categoria: "Calzado",
        tipo: "Zapatilla de Trekking",
        descripcion: "Zapatilla de trekking liviana con membrana Gore-Tex impermeable y suela Contagrip que agarra bien en roca y tierra suelta. Ideal para salidas de dia y travesias cortas.",
        precio: 159990,
        stock: 14,
        stockCritico: 4,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvN2jtDIBSluz1YjLpfNnBCbvsaHlBZqx8M7j1focjKw&s=10"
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
        imagen: "https://www.merrell.cl/cdn/shop/collections/Botines_9528ac3d-a43c-486e-b624-99f11372192d.png?v=1783443156&width=360"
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
        imagen: "https://www.volkanica.cl/cdn/shop/files/56s_999100_02_600x.jpg?v=1769458597"
    },
    {
        id: 4,
        codigo: "CAL004",
        nombre: "Bota Lowa Renegade GTX Mid",
        categoria: "Calzado",
        tipo: "Bota de Trekking",
        descripcion: "Bota de caña media con Gore-Tex, gran soporte de tobillo y suela Vibram. Pensada para travesias de varios dias cargando mochila.",
        precio: 219990,
        stock: 7,
        stockCritico: 2,
        imagen: "https://tatoo-article.s3.us-east-1.amazonaws.com/a/p/15858/xl/f3b61c81-3188-47c7-b618-942b90827a24.webp"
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
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSij4NjCijVHBlqLNHFkcvWM914ym4l8y4YY-eR_7mbb4zDG5vRID3Ln1Av&s=10"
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
        imagen: "https://http2.mlstatic.com/D_NQ_NP_968117-MLC91211961562_092025-O-botines-columbia-newton-ridge-plus-ii--waterproof.webp"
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
        imagen: "https://www.desnivel.com/images/2026/06/xlt3.png"
    },

    // ---------- VESTUARIO ----------
    {
        id: 8,
        codigo: "VES001",
        nombre: "Pantalon Columbia Silver Ridge Convertible",
        categoria: "Vestuario",
        tipo: "Pantalon",
        descripcion: "Pantalon desmontable que se convierte en short, de secado rapido y con proteccion solar UPF 50. Muy practico para los dias de calor en el cerro.",
        precio: 54990,
        stock: 22,
        stockCritico: 6,
        imagen: "https://caliroots.com/cdn/shop/products/1794891-221_KHK_1_1600x.png?v=1679704910"
    },
    {
        id: 9,
        codigo: "VES002",
        nombre: "Pantalon The North Face Exploration",
        categoria: "Vestuario",
        tipo: "Pantalon",
        descripcion: "Pantalon de trekking elasticado y resistente a la abrasion, con tratamiento repelente al agua y bolsillos con cierre.",
        precio: 69990,
        stock: 15,
        stockCritico: 4,
        imagen: "https://maxsportstore.com/cdn/shop/files/B2B_NF0A8EC3JK3-HERO.png?v=1784126789&width=1214"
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
        imagen: "https://limitesur.cl/wp-content/uploads/2020/10/Torrent_Insulated_Black.png"
    },
    {
        id: 11,
        codigo: "VES004",
        nombre: "Chaqueta The North Face ThermoBall Eco",
        categoria: "Vestuario",
        tipo: "Chaqueta Aislante",
        descripcion: "Chaqueta con aislamiento sintetico que abriga incluso humeda. Liviana y compresible, cabe en un bolsillo de la mochila.",
        precio: 179990,
        stock: 8,
        stockCritico: 2,
        imagen: "https://cl-cenco-pim-resizer.ecomm.cencosud.com/unsafe/adaptive-fit-in/3840x0/filters:quality(75)/prd-cl/product-medias/3ee25531-5946-4f8a-ab6a-01799cf324e9/MK5CLRDRJ1/MK5CLRDRJ1-5/1772206449247-MK5CLRDRJ1-5-4.png"
    },
    {
        id: 12,
        codigo: "VES005",
        nombre: "Chaqueta Polar Lippi Therm-Pro",
        categoria: "Vestuario",
        tipo: "Polar",
        descripcion: "Polar de abrigo intermedio, suave y transpirable. Funciona como segunda capa en la montaña o como chaqueta liviana en la ciudad.",
        precio: 49990,
        stock: 19,
        stockCritico: 5,
        imagen: "https://albasini.cl/wp-content/uploads/2026/07/product_template_158777.jpg"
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
        imagen: "https://www.tradeinn.com/f/13687/136879888/icebreaker-camiseta-interior-de-manga-larga-200-oasis-merino.webp"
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
        imagen: "https://darntough.com/cdn/shop/files/1466_Black-2Pack.png?v=1773263860&width=1080"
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
        imagen: "https://tatoo-article.s3.us-east-1.amazonaws.com/a/p/25967/m/5341d31d-ea8a-4582-9800-9ae7b3fc29b1.webp"
    },

    // ---------- CAMPING ----------
    {
        id: 16,
        codigo: "CAM001",
        nombre: "Carpa MSR Hubba Hubba 2",
        categoria: "Camping",
        tipo: "Carpa",
        descripcion: "Carpa ultraliviana para dos personas, de doble pared y montaje rapido. Dos puertas y dos absides para guardar mochilas y botas.",
        precio: 449990,
        stock: 4,
        stockCritico: 2,
        imagen: "https://tatoo-article.s3.us-east-1.amazonaws.com/a/p/21136/xl/476ca03e-2d40-40ef-91ac-c2e7928ce513.webp"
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
        imagen: "https://i5.walmartimages.cl/asr/ca4aa4dd-ec44-43b5-ac9d-efeee7fe18fc.807cef32437690a9e65396588675150f.jpeg?odnHeight=2000&odnWidth=2000&odnBg=ffffff"
    },
    {
        id: 18,
        codigo: "CAM003",
        nombre: "Carpa Naturehike Cloud Up 2",
        categoria: "Camping",
        tipo: "Carpa",
        descripcion: "Carpa liviana para dos personas con muy buena relacion entre precio y peso. Buena opcion para tus primeras travesias.",
        precio: 139990,
        stock: 6,
        stockCritico: 2,
        imagen: "https://cdnx.jumpseller.com/tienda-ruta-outdoor/image/66971571/thumb/1440/1440?1756325853"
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
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8qLIyOBBwYMbqMWU3V_oStnz0CYhmMh4Om6JhbRLei_0VQCUWqWkv2fRW&s=10"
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
        imagen: "https://dojiw2m9tvv09.cloudfront.net/14846/product/11627-thermarest-neoair-xlite-nxt-solarflare-regular-top6764.jpg"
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
        imagen: "https://www.stanley1913.cl/cdn/shop/files/original_45a5e68e-df4b-475a-b50d-4df602071e59.png?crop=center&height=1500&v=1761061132&width=1500"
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
        imagen: "https://www.hydroflask.com/gb/media/catalog/product/w/3/w32cts035-32-oz-wide-flex-cap-birch-straight_1.jpg"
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
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ15Wk-fWObzeNi65prpUGsoS4JK9KJtCnBKZ9SSaCg0Uh3whUWmVpR9Wo&s=10"
    },

    // ---------- EQUIPAMIENTO ----------
    {
        id: 24,
        codigo: "EQU001",
        nombre: "Mochila Osprey Atmos AG 65",
        categoria: "Equipamiento",
        tipo: "Mochila",
        descripcion: "Mochila de travesia de 65 litros con espaldar ventilado Anti-Gravity, cinturon ajustable y multiples accesos. Para rutas de varios dias.",
        precio: 299990,
        stock: 6,
        stockCritico: 2,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9MgDUB7IjXxyMVMwpsnIIDO4OYA9kWjG8EVd9dUyUnCUz1rNXF9j6ZSA&s=10"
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
        imagen: "https://www.chilemontana.cl/wp-content/uploads/2026/08/aircontact-core-50-10-0-black-37746826b2d16c1de867207611ed6230_1920x1920-parte8.webp"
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
        imagen: "https://media.falabella.com/falabellaCL/17506441_1/w=800,h=800,fit=pad"
    },
    {
        id: 27,
        codigo: "EQU004",
        nombre: "Bastones Black Diamond Trail Ergo Cork",
        categoria: "Equipamiento",
        tipo: "Bastones",
        descripcion: "Par de bastones telescopicos de aluminio con mangos de corcho. Reducen el impacto en las rodillas en las bajadas largas.",
        precio: 89990,
        stock: 12,
        stockCritico: 3,
        imagen: "https://cdn.deporvillage.com/cdn-cgi/image/h=960,w=768,dpr=1,f=auto,q=75,fit=contain,background=white/product-vertical/bd-bd1125066006_002.jpg"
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
        imagen: "https://cdn.barrabes.com/product/XLarge/141367_1208202590824.jpg"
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
        imagen: "https://http2.mlstatic.com/D_NQ_NP_769458-CBT110846194898_052026-O.webp"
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
        imagen: "https://http2.mlstatic.com/D_Q_NP_841076-CBT113361017475_062026-O.webp"
    }

];

// ------------------------------------------------------------
// Si el administrador creo, edito o elimino productos, la tienda
// usa esa lista guardada en vez del arreglo de arriba
// ------------------------------------------------------------
const productosGuardados = JSON.parse(localStorage.getItem("PRODUCTOS_HIKESHOP"));

if (productosGuardados && productosGuardados.length > 0) {
    productosHike.splice(0, productosHike.length);

    productosGuardados.forEach(producto => {
        productosHike.push(producto);
    });
}

const contenedor = document.querySelector("#contenedor-productos");

// ------------------------------------------------------------
// Llena el select de tipos según la categoría de la página
// ------------------------------------------------------------
function cargarTipos() {
    const selectorTipo = document.getElementById("filtro-tipo");
    if (!contenedor || !selectorTipo) return;

    const categoriaPagina = (contenedor.dataset.categoria || "todos").toLowerCase().trim();
    const tiposAgregados = [];

    productosHike.forEach(producto => {
        const esDeLaPagina = categoriaPagina === "todos" ||
            producto.categoria.toLowerCase().trim() === categoriaPagina;

        if (esDeLaPagina && !tiposAgregados.includes(producto.tipo)) {
            tiposAgregados.push(producto.tipo);
        }
    });

    tiposAgregados.sort((a, b) => a.localeCompare(b));

    tiposAgregados.forEach(tipo => {
        selectorTipo.innerHTML += `<option value="${tipo}">${tipo}</option>`;
    });
}

// ------------------------------------------------------------
// Dibuja los productos aplicando filtros y orden
// ------------------------------------------------------------
function renderProductos(lista) {
    if (!contenedor) return;

    const categoriaFiltro = (contenedor.dataset.categoria || "todos").toLowerCase().trim();
    const ruta = contenedor.dataset.ruta || "";

    let listaAfectada = [...lista];

    // 1) Filtro por categoría de la página
    if (categoriaFiltro !== "todos") {
        listaAfectada = listaAfectada.filter(producto =>
            producto.categoria.toLowerCase().trim() === categoriaFiltro
        );
    }

    // 2) Filtro por tipo de producto (Carpa, Mochila, Termo, etc.)
    const selectorTipo = document.getElementById("filtro-tipo");
    if (selectorTipo && selectorTipo.value !== "todos") {
        listaAfectada = listaAfectada.filter(producto =>
            producto.tipo === selectorTipo.value
        );
    }

    // 3) Filtro por texto del buscador
    const inputBusqueda = document.getElementById("input-busqueda");
    if (inputBusqueda) {
        const textoBusqueda = inputBusqueda.value.toLowerCase().trim();
        if (textoBusqueda !== "") {
            listaAfectada = listaAfectada.filter(producto =>
                producto.nombre.toLowerCase().includes(textoBusqueda)
            );
        }
    }

    // 4) Filtro por rango de precio
    const selectorPrecio = document.getElementById("filtro-precio");
    if (selectorPrecio && selectorPrecio.value !== "todos") {
        const rango = selectorPrecio.value.split("-");
        const minimo = Number(rango[0]);
        const maximo = Number(rango[1]);

        listaAfectada = listaAfectada.filter(producto =>
            producto.precio >= minimo && producto.precio <= maximo
        );
    }

    // 5) Orden alfabético o por precio
    const selectorOrden = document.getElementById("orden-productos");
    if (selectorOrden) {
        const orden = selectorOrden.value;

        if (orden === "az") {
            listaAfectada.sort((a, b) => a.nombre.localeCompare(b.nombre));
        } else if (orden === "za") {
            listaAfectada.sort((a, b) => b.nombre.localeCompare(a.nombre));
        } else if (orden === "menor") {
            listaAfectada.sort((a, b) => a.precio - b.precio);
        } else if (orden === "mayor") {
            listaAfectada.sort((a, b) => b.precio - a.precio);
        }
    }

    // Contador de resultados
    const contadorResultados = document.getElementById("contador-resultados");
    if (contadorResultados) {
        contadorResultados.innerText = `${listaAfectada.length} producto(s) encontrado(s)`;
    }

    // El home solo muestra unos pocos productos
    const limite = Number(contenedor.dataset.limite || 0);
    if (limite > 0) {
        listaAfectada = listaAfectada.slice(0, limite);
    }

    contenedor.innerHTML = "";

    // Mensaje cuando no hay coincidencias
    if (listaAfectada.length === 0) {
        contenedor.innerHTML = `
            <div class="col-12">
                <div class="caja-vidrio text-center p-5">
                    <i class="bi bi-search fs-1"></i>
                    <p class="mt-3 mb-0 fw-bold">No encontramos productos con esos filtros.</p>
                </div>
            </div>
        `;
        return;
    }

    listaAfectada.forEach(producto => {
        contenedor.innerHTML += `
            <div class="col-12 col-md-6 col-lg-3 mb-4">
                <article class="card-producto h-100 d-flex flex-column">
                    <div class="caja-imagen enlace-producto" onclick="verDetalle(${producto.id}, '${ruta}')">
                        <img src="${producto.imagen}" alt="${producto.nombre}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <div class="mb-2">
                            <span class="badge badge-hike">${producto.categoria}</span>
                            <span class="badge badge-tipo">${producto.tipo}</span>
                        </div>
                        <span class="enlace-producto" onclick="verDetalle(${producto.id}, '${ruta}')">
                            <h2 class="h6 fw-bold">${producto.nombre}</h2>
                        </span>
                        <p class="fs-5 precio-producto mt-auto mb-3">$${producto.precio.toLocaleString("es-CL")}</p>
                        <button class="btn btn-hike w-100" onclick="agregarAlCarrito('${producto.id}')">
                            <i class="bi bi-cart-plus me-1"></i> Agregar al carrito
                        </button>
                    </div>
                </article>
            </div>
        `;
    });
}

// ------------------------------------------------------------
// Deja todos los filtros como al inicio
// ------------------------------------------------------------
function limpiarFiltros() {
    const inputBusqueda = document.getElementById("input-busqueda");
    const selectorTipo = document.getElementById("filtro-tipo");
    const selectorPrecio = document.getElementById("filtro-precio");
    const selectorOrden = document.getElementById("orden-productos");

    if (inputBusqueda) inputBusqueda.value = "";
    if (selectorTipo) selectorTipo.value = "todos";
    if (selectorPrecio) selectorPrecio.value = "todos";
    if (selectorOrden) selectorOrden.value = "default";

    renderProductos(productosHike);
}

// Al cargar la página se arman los filtros y se dibuja el catálogo
document.addEventListener("DOMContentLoaded", () => {
    cargarTipos();
    renderProductos(productosHike);
});
