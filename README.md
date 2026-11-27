# HikeShop — Tienda de trekking y montañismo (React)

Tienda online de implementos de trekking y montañismo, migrada desde el sitio estático
(HTML + CSS + JavaScript + Bootstrap) a **React**. Mantiene las mismas páginas, reglas de
negocio y estilo visual, ahora organizado en componentes, con estado global y pruebas
unitarias con **Jasmine + Karma**.

Desarrollado por **Luis Felipe Mallada** — DSY1104 Desarrollo Fullstack II, Evaluación Parcial 2.

## Tecnologías

| Uso | Herramienta |
| --- | --- |
| Interfaz | React 18 (componentes funcionales y hooks) |
| Navegación | React Router 6 |
| Estilos y diseño responsivo | Bootstrap 5 + Bootstrap Icons + `src/styles/styles.css` |
| Estado global | Context API (`useContext`) + `useState` + `localStorage` |
| Servidor de desarrollo y build | Vite |
| Pruebas unitarias | Jasmine + Karma (Chrome headless) + Testing Library |
| Cobertura | karma-coverage + babel-plugin-istanbul (mínimo 60%) |

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior y Google Chrome (para las pruebas).

```bash
npm install        # instala las dependencias
npm run dev        # abre la tienda en http://localhost:5173
npm test           # ejecuta las pruebas con Karma y genera la cobertura
npm run build      # genera la versión de producción en dist/
```

El reporte de cobertura queda en `coverage/html/index.html`. Si Karma no encuentra Chrome,
define la variable `CHROME_BIN` con la ruta del ejecutable de Chrome o Chromium.

## Datos de prueba

- **Administrador:** `pipemallada@duoc.cl` / `Hike2026`
- **Cupones:** `MALADA33` (33%), `BLACKFRIDAY` (50%) y `XMAS2026` (44%)
- Correos aceptados: `@duoc.cl`, `@profesor.duoc.cl` y `@gmail.com`. Contraseña de 4 a 10 caracteres.

Los datos se guardan en `localStorage` del navegador. Para volver al estado inicial, borra el
almacenamiento del sitio desde las herramientas de desarrollador.

## Qué cubre (según la pauta de evaluación)

1. **Páginas principales:** Home (`/`), Productos (`/productos` y `/productos/:categoria`),
   detalle (`/producto/:id`), Login/Registro (`/login`) y Carrito (`/carrito`). También Nosotros,
   Blogs, detalle de blog y Contacto.
2. **Panel de administración** (`/admin`): CRUD completo de productos (listar, crear, editar y
   eliminar) y de usuarios. El Vendedor solo puede ver; el Cliente no entra.
3. **Autenticación:** login funcional con validaciones, sesión persistente, rutas protegidas por rol.
4. **Datos y estado:** `AuthContext`, `ProductosContext` y `CarritoContext` con `useState` y
   `useContext`, sincronizados con `localStorage`.
5. **Pruebas unitarias:** 112 pruebas en 21 archivos, con 98% de cobertura (ver
   [docs/cobertura-testing.md](docs/cobertura-testing.md)).

### Imágenes de productos

En **Nuevo producto** y **Editar producto** la imagen se ingresa como **URL** (por ejemplo
`https://...jpg`) y se ve una vista previa al instante. También se acepta una ruta a una
imagen guardada en `public/` (por ejemplo `img/productos/carpa.jpg`). Si un producto no tiene
imagen, o la URL no carga, se muestra un ícono en su lugar.

Para cambiar las imágenes iniciales, completa el campo `imagen` de cada producto en
`src/data/productos.js`. Las fotos del carrusel y de los blogs están en
`src/components/Carrusel.jsx` y `src/data/blogs.js`.

## Estructura

```
src/
  main.jsx               punto de entrada (BrowserRouter + estilos)
  App.jsx                proveedores de estado y rutas
  context/               AuthContext, ProductosContext, CarritoContext
  hooks/useFormulario.js formularios controlados con validación en vivo
  components/            Navbar, Footer, Carrusel, TarjetaProducto, BotonAgregar,
                         ImagenProducto, FiltrosProductos, CampoFormulario, RutaProtegida...
  components/admin/      AdminLayout, FormularioProducto, FormularioUsuario
  pages/                 Home, Catalogo, ProductoDetalle, Login, Carrito, Nosotros, Blogs...
  pages/admin/           AdminInicio, AdminProductos, AdminProductoNuevo/Editar, AdminUsuarios...
  data/                  productos, categorías, regiones, cupones y blogs
  utils/                 validaciones, carrito, filtros, formato y localStorage
  styles/styles.css      estilos propios (paleta blanco + café)
tests/                   pruebas Jasmine (*.spec.js / *.spec.jsx)
karma.conf.cjs           configuración de Karma
```
