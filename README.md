# HikeShop — Tienda de trekking y montañismo (Frontend React)

Tienda online de implementos de trekking y montañismo hecha en **React**. Desde la Evaluación
Parcial 3 está integrada con un **backend Spring Boot + MySQL**: los productos, usuarios y boletas
vienen de la API REST, el login usa **JWT** y cada rol ve solo lo que le corresponde.

Desarrollado por **Luis Felipe Mallada** — DSY1104 Desarrollo Fullstack II.

- Backend (API REST): https://github.com/pipemallada/HikeProShopBackend
- **Tienda publicada (AWS EC2):** http://54.156.24.65

### Documentos de la entrega

| Documento | Archivo |
| --- | --- |
| ERS (Especificación de Requisitos) | [docs/ERS.md](docs/ERS.md) · [PDF](docs/ERS.pdf) |
| Manual de usuario (con pantallazos) | [docs/Manual_de_Usuario_HikeShop.docx](docs/Manual_de_Usuario_HikeShop.docx) |
| Informe de cobertura de pruebas | [docs/cobertura-testing.md](docs/cobertura-testing.md) |
| Documentación de APIs, documento de integración, Postman y respaldo SQL | Repositorio del backend |

## Tecnologías

| Uso | Herramienta |
| --- | --- |
| Interfaz | React 18 (componentes funcionales y hooks) |
| Navegación | React Router 6 |
| Estilos y diseño responsivo | Bootstrap 5 + Bootstrap Icons + `src/styles/styles.css` |
| Comunicación con el backend | `fetch` en una capa de servicios (`src/services/api.js`) |
| Estado global | Context API (`AuthContext`, `ProductosContext`, `CarritoContext`) |
| Servidor de desarrollo y build | Vite (URL de la API en la variable `VITE_API_URL`) |
| Pruebas unitarias | Jasmine + Karma (Chrome headless) + Testing Library |
| Despliegue | Docker + nginx (AWS EC2) |

## Arquitectura

```
Componentes / páginas ──▶ Contextos (estado) ──▶ services/api.js ──fetch──▶ API REST Spring Boot ──▶ MySQL
                                                   │
                                                   ├─ agrega "Authorization: Bearer <accessToken>"
                                                   ├─ si recibe 401 renueva el token con /auth/refresh y repite la petición
                                                   └─ convierte los errores HTTP en mensajes para la interfaz
```

- **Ningún componente usa `fetch` directamente**: todo pasa por `src/services/api.js`.
- **Sin datos quemados:** productos, categorías, usuarios, boletas y cupones vienen de la API.
  Solo los blogs, regiones/comunas y textos informativos son contenido fijo del sitio.
- **Estados de carga y error:** mientras la API responde se muestra "Cargando..." y, si falla, un
  mensaje con botón **Reintentar** (`src/components/EstadoCarga.jsx`). Los botones de los formularios
  se deshabilitan mientras se envían ("Guardando...", "Entrando...").

## Sesión y seguridad

1. El login (`POST /auth/login`) devuelve un **accessToken** (30 min), un **refreshToken** (7 días) y
   los datos del usuario. La contraseña nunca se guarda en el navegador.
2. La sesión se guarda en `localStorage` (`SESION_HIKESHOP`), así **sigue activa al recargar la página**.
   Al abrir la tienda se revisa la fecha de expiración del refreshToken: si venció, la sesión se descarta.
3. Cada petición envía el accessToken. Si el backend responde **401** (token vencido), `api.js` pide
   tokens nuevos con el refreshToken y repite la petición sin que el usuario lo note. Si la renovación
   falla (cuenta desactivada o refreshToken vencido), la sesión se cierra.
4. **Salir** borra la sesión del navegador.

### Restricciones por rol

| Rol | Qué ve en el frontend |
| --- | --- |
| Administrador | Tienda + panel completo: productos (crear, editar, eliminar), usuarios (crear, editar rol y estado, eliminar) y boletas. |
| Vendedor | Tienda + panel solo con **Listado de productos** (y su detalle) y **Boletas** (lista y detalle). No ve usuarios ni botones de crear/editar/eliminar. |
| Cliente | Solo la tienda. Si intenta entrar a `/admin` vuelve al inicio. |

`RutaProtegida` revisa el rol antes de mostrar cada ruta del panel y `AdminLayout` arma el menú según el rol.
Aunque alguien escriba la URL o llame a la API a mano, el **backend vuelve a validar el rol** y responde 403.

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior y el **backend encendido** (ver su README).

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # abre la tienda en http://localhost:5173
```

El archivo `.env` define la URL de la API (no se sube a GitHub):

```
VITE_API_URL=http://localhost:8080/api/v1
```

Otros comandos:

```bash
npm test          # pruebas con Karma + cobertura (coverage/html/index.html)
npm run build     # versión de producción en dist/
```

Si Karma no encuentra Chrome, define la variable `CHROME_BIN` con la ruta del ejecutable de Chrome o Chromium.

## Credenciales de prueba

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `pipemallada@duoc.cl` | `Hike2026` |
| Vendedor | `vendedor@duoc.cl` | `Vende2026` |
| Cliente | `cliente@gmail.com` | `Cliente26` |

- **Cupones:** `MALADA33` (33%), `BLACKFRIDAY` (50%) y `XMAS2026` (44%).
- Correos aceptados: `@duoc.cl`, `@profesor.duoc.cl` y `@gmail.com`. Contraseña de 4 a 10 caracteres.

## Imágenes

- **Productos:** foto oficial de cada producto (tomada del sitio de la marca o de su tienda), guardada en
  `public/img/productos/<CODIGO>.jpg`. Se usan solo con fines académicos.
- **Blogs:** fotos reales de Cerro La Campana y Torres del Paine de Wikimedia Commons (licencia CC BY-SA 4.0).
  Cada entrada muestra el autor y la licencia, como exige esa licencia.
- Para cambiar la foto de un producto: en el panel, **Editar producto → Imagen (URL)**, o reemplazar el archivo.

## Pruebas

**127 pruebas** en 22 archivos con **97,9%** de cobertura. Usan una **API falsa** (`tests/apiFalsa.js`) que
reemplaza `fetch` y responde como el backend real (mismas rutas, códigos y permisos), así no necesitan el
backend encendido. Detalle en [docs/cobertura-testing.md](docs/cobertura-testing.md).

## Despliegue

El frontend se compila con Docker (`Dockerfile`) y lo sirve nginx (`nginx.conf`), con `VITE_API_URL`
apuntando a la URL pública del backend. La guía completa para AWS EC2 (MySQL + backend + frontend con
un solo `docker compose`) está en el repositorio del backend:
[DESPLIEGUE.md](https://github.com/pipemallada/HikeProShopBackend/blob/main/DESPLIEGUE.md).

## Estructura

```
src/
  main.jsx               punto de entrada (BrowserRouter + estilos)
  App.jsx                proveedores de estado y rutas (protegidas por rol)
  services/api.js        capa de servicios: todas las llamadas a la API REST y manejo de tokens
  context/               AuthContext (sesion y usuarios), ProductosContext, CarritoContext
  hooks/useFormulario.js formularios controlados con validación en vivo
  components/            Navbar, Footer, Carrusel, TarjetaProducto, EstadoCarga, RutaProtegida...
  components/admin/      AdminLayout (menu por rol), FormularioProducto, FormularioUsuario
  pages/                 Home, Catalogo, ProductoDetalle, Login, Carrito, Nosotros, Blogs...
  pages/admin/           AdminInicio, AdminProductos, AdminProductoDetalle, AdminBoletas,
                         AdminBoletaDetalle, AdminUsuarios...
  data/                  regiones y blogs (contenido fijo del sitio)
  utils/                 validaciones, carrito, filtros, formato y localStorage
tests/                   pruebas Jasmine, API falsa y datos de prueba
docs/                    ERS, informe de cobertura y manual de usuario
```
