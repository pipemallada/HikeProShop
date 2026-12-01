# Documento de cobertura de testing — HikeShop (React + API REST)

## 1. Entorno de pruebas

| Pieza | Rol |
| --- | --- |
| **Jasmine** | Framework de pruebas: `describe`, `it`, `expect`, `beforeEach`, spies y reloj falso. |
| **Karma** | Ejecuta las pruebas en un navegador real (Chrome headless) y reporta los resultados. |
| **Webpack + Babel** | Transforman el JSX de React antes de enviarlo al navegador (`karma-webpack`). |
| **Testing Library** | Renderiza componentes y los consulta como lo haría un usuario (por etiqueta, rol o texto). |
| **babel-plugin-istanbul + karma-coverage** | Instrumentan `src/` y generan el reporte de cobertura. |

Configuración: `karma.conf.cjs`. Las pruebas viven en `tests/` y se ejecutan con `npm test`.
La configuración exige un mínimo de **60%** en sentencias, ramas, funciones y líneas: si la
cobertura baja de ese umbral, `npm test` falla.

Reportes generados en `coverage/`:
- `coverage/html/index.html`: reporte navegable archivo por archivo.
- `coverage/resumen.txt`: tabla de cobertura por archivo.
- `coverage/lcov.info`: formato estándar para otras herramientas.

## 2. Uso de mocks

| Mock | Dónde | Para qué |
| --- | --- | --- |
| **API falsa** (`tests/apiFalsa.js`) | Todas las pruebas que usan contextos o páginas | Reemplaza `window.fetch` y responde como el backend real: mismas rutas `/api/v1`, códigos HTTP (200, 201, 204, 400, 401, 403, 404, 409), mensajes y permisos por rol, con datos en memoria. Así las pruebas no necesitan el backend ni MySQL. |
| Tokens JWT de prueba | `apiFalsa.js` (`crearToken`, `sesionDe`) | Tokens con la misma forma que un JWT (payload legible con `exp`, `rol` y `tipo`) para probar sesión persistente, token vencido y renovación con refreshToken. |
| `db.apagado = true` | `ProductosContext.spec`, `Catalogo.spec`, `Login.spec` | Simula el backend caído para probar los mensajes de error y el botón "Reintentar". |
| `spyOn(window, "fetch")` | `Login.spec` | Verifica que un formulario inválido no llega a llamar a la API. |
| `jasmine.createSpy` | `FiltrosProductos.spec`, `CampoFormulario.spec` | Reemplaza las funciones recibidas por props y verifica con qué argumentos se llaman. |
| `spyOn(Storage.prototype, ...)` | `storage.spec` | Simula un `localStorage` que falla (modo privado o cuota llena). |
| `spyOn(window, "confirm")` | `AdminProductos.spec`, `AdminUsuarios.spec` | Responde "Aceptar" o "Cancelar" al confirmar una eliminación, sin abrir diálogos. |
| `jasmine.clock()` | `Carrusel.spec`, `TarjetaProducto.spec` | Reloj falso para avanzar `setInterval` y `setTimeout` sin esperar. |
| `jasmine.spyOnGlobalErrorsAsync` | `AuthContext.spec` | Captura el error global que React emite al usar un contexto fuera de su proveedor. |
| `MemoryRouter` y `localStorage` preparado | `tests/helpers.jsx` | Simulan la navegación, la sesión guardada (con tokens) y el carrito de cada caso. |

`karma.conf.cjs` define `VITE_API_URL` para las pruebas (`http://api.prueba/api/v1`), la misma URL que atiende la API falsa.

## 3. Pruebas por archivo (127 en total)

| Archivo | Pruebas | Qué verifica |
| --- | --- | --- |
| `utils/validaciones.spec.js` | 12 | Correos permitidos, RUN con módulo 11, URL de imagen, contraseña opcional al editar, todas las reglas de los formularios. |
| `utils/carrito.spec.js` | 5 | Agregar respetando stock, cambiar cantidades, armar líneas, totales y cupones. |
| `utils/filtros-formato.spec.js` | 10 | Categorías, búsqueda, filtros por tipo y precio, orden, formato de precios y fechas de boletas. |
| `utils/storage.spec.js` | 3 | Lectura y escritura en `localStorage`, JSON corrupto y errores simulados. |
| `context/AuthContext.spec.jsx` | 10 | Login contra la API, tokens guardados, cuentas desactivadas, sesión al recargar, refreshToken vencido, renovación automática del accessToken, registro y CRUD de usuarios. |
| `context/ProductosContext.spec.jsx` | 6 | Carga desde la API, backend caído y reintento, CRUD de productos, errores 404/409 y 403 para un cliente. |
| `context/CarritoContext.spec.jsx` | 7 | Agregar con límite de stock, cupones validados en la API, compra que crea la boleta, compra rechazada por stock. |
| `hooks/useFormulario.spec.jsx` | 3 | Validación en vivo, campos tocados, validar todo y reiniciar. |
| `components/ImagenProducto.spec.jsx` | 3 | Ícono sin imagen, URL y rutas locales, estado de error al no cargar. |
| `components/CampoFormulario.spec.jsx` | 4 | Clases de validación, mensajes, eventos y variantes select/textarea. |
| `components/FiltrosProductos.spec.jsx` | 3 | Props recibidas y eventos hacia el padre (spies). |
| `components/Carrusel.spec.jsx` | 3 | Avance automático con reloj falso, flechas, indicadores y props propias. |
| `components/TarjetaProducto.spec.jsx` | 4 | Datos del producto, agregar al carrito, mensaje temporal, agotado y FREE. |
| `components/Navbar.spec.jsx` | 4 | Contador del carrito, saludo, enlace al panel según rol, cierre de sesión, menú móvil. |
| `components/RutaProtegida.spec.jsx` | 4 | Redirecciones por sesión y rol. |
| `pages/Login.spec.jsx` | 7 | Validaciones sin llamar a la API, error del backend, servidor caído, login admin, retorno al carrito, registro, comunas por región. |
| `pages/Carrito.spec.jsx` | 7 | Estado "Cargando", carrito vacío, totales, cantidades, cupones, pago que crea la boleta y vaciar. |
| `pages/Catalogo.spec.jsx` | 7 | Home, catálogo con filtros, rutas por categoría, 404, detalle, stock crítico y error con reintento. |
| `pages/AdminProductos.spec.jsx` | 8 | CRUD completo desde el panel, vista previa de imagen, 409 por código repetido, detalle en el panel, permisos del vendedor. |
| `pages/AdminUsuarios.spec.jsx` | 6 | Listar con estado, crear, editar (contraseña opcional, desactivar), rechazo del backend al quitarse el rol, eliminar, vendedor sin acceso. |
| `pages/AdminBoletas.spec.jsx` | 5 | Lista y detalle de boletas para el vendedor, contador del inicio, boleta inexistente, salir desde el panel, cliente sin acceso. |
| `pages/Sitio.spec.jsx` | 6 | Nosotros, blogs (con el crédito de su foto), contacto, página 404 y acceso al panel sin sesión. |

## 4. Resultados

Última ejecución: **127 de 127 pruebas exitosas**.

| Métrica | Cobertura | Detalle |
| --- | --- | --- |
| Sentencias | **97,90%** | 933 / 953 |
| Ramas | **92,74%** | 626 / 675 |
| Funciones | **98,63%** | 288 / 292 |
| Líneas | **98,54%** | 745 / 756 |

Por carpeta:

| Carpeta | Sentencias | Ramas |
| --- | --- | --- |
| `src/services` | 96,7% | 91,4% |
| `src/utils` | 99,1% | 97,2% |
| `src/data` | 100% | 100% |
| `src/context` | 98,2% | 90,0% |
| `src/hooks` | 100% | 85,7% |
| `src/components` | 100% | 98,0% |
| `src/components/layout` | 100% | 100% |
| `src/components/admin` | 96,4% | 92,2% |
| `src/pages` | 98,0% | 91,7% |
| `src/pages/admin` | 93,8% | 80,2% |

## 5. Análisis

- Todas las métricas superan con amplitud el mínimo de 60% exigido.
- La capa de servicios (`src/services/api.js`) se prueba a través de los contextos y las páginas:
  token en el header, renovación con refreshToken, cierre de sesión cuando ya no se puede renovar,
  errores HTTP traducidos a mensajes y servidor caído.
- La lógica de negocio del frontend (validaciones, carrito, filtros) está en funciones puras de
  `src/utils`, por eso se prueba de forma aislada y alcanza casi el 100%.
- Lo que queda sin cubrir son ramas secundarias: cambiar el RUN de un usuario al editarlo y
  algunos casos de redirección del login.
- `src/main.jsx` no se incluye porque solo monta la aplicación en el navegador; las rutas y
  proveedores que define `App.jsx` sí se prueban.
- El backend tiene además sus propias pruebas de integración (JUnit + MockMvc, 13 pruebas) en el
  repositorio HikeProShopBackend.
