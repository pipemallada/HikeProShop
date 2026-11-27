# Documento de cobertura de testing — HikeShop (React)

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
| `jasmine.createSpy` | `FiltrosProductos.spec`, `CampoFormulario.spec` | Reemplaza las funciones recibidas por props y verifica con qué argumentos se llaman. |
| `spyOn(Storage.prototype, ...)` | `storage.spec` | Simula un `localStorage` que falla (modo privado o cuota llena). |
| `spyOn(window, "confirm")` | `AdminProductos.spec`, `AdminUsuarios.spec` | Responde "Aceptar" o "Cancelar" al confirmar una eliminación, sin abrir diálogos. |
| `jasmine.clock()` | `Carrusel.spec`, `TarjetaProducto.spec` | Reloj falso para avanzar `setInterval` y `setTimeout` sin esperar. |
| `jasmine.spyOnGlobalErrorsAsync` | `AuthContext.spec` | Captura el error global que React emite al usar un contexto fuera de su proveedor. |
| `MemoryRouter` y `localStorage` preparado | `tests/helpers.jsx` | Simulan la navegación y el estado guardado (sesión, carrito, productos) de cada caso. |

## 3. Pruebas por archivo (112 en total)

| Archivo | Pruebas | Qué verifica |
| --- | --- | --- |
| `utils/validaciones.spec.js` | 12 | Correos permitidos, RUN con módulo 11, URL de imagen, todas las reglas de los formularios. |
| `utils/carrito.spec.js` | 5 | Agregar respetando stock, cambiar cantidades, armar líneas, totales y cupones. |
| `utils/filtros-formato.spec.js` | 9 | Categorías, búsqueda, filtros por tipo y precio, orden, formato de precios y datos auxiliares. |
| `utils/storage.spec.js` | 3 | Lectura y escritura en `localStorage`, JSON corrupto y errores simulados. |
| `context/AuthContext.spec.jsx` | 7 | Admin inicial, login y logout, registro, CRUD de usuarios, reglas de duplicados. |
| `context/ProductosContext.spec.jsx` | 6 | CRUD de productos, ids únicos, códigos repetidos, descuento de stock. |
| `context/CarritoContext.spec.jsx` | 6 | Agregar con límite de stock, los 3 cupones, compra final, carritos antiguos. |
| `hooks/useFormulario.spec.jsx` | 3 | Validación en vivo, campos tocados, validar todo y reiniciar. |
| `components/ImagenProducto.spec.jsx` | 3 | Ícono sin imagen, URL y rutas locales, estado de error al no cargar. |
| `components/CampoFormulario.spec.jsx` | 4 | Clases de validación, mensajes, eventos y variantes select/textarea. |
| `components/FiltrosProductos.spec.jsx` | 3 | Props recibidas y eventos hacia el padre (spies). |
| `components/Carrusel.spec.jsx` | 3 | Avance automático con reloj falso, flechas, indicadores y props propias. |
| `components/TarjetaProducto.spec.jsx` | 4 | Datos del producto, agregar al carrito, mensaje temporal, agotado y FREE. |
| `components/Navbar.spec.jsx` | 4 | Contador del carrito, saludo, enlace al panel según rol, menú móvil. |
| `components/RutaProtegida.spec.jsx` | 4 | Redirecciones por sesión y rol. |
| `pages/Login.spec.jsx` | 6 | Validaciones, error de credenciales, login admin, retorno al carrito, registro completo, comunas por región. |
| `pages/Carrito.spec.jsx` | 6 | Carrito vacío, totales, cantidades, cupones, pago con sesión y vaciar. |
| `pages/Catalogo.spec.jsx` | 6 | Home, catálogo con filtros, rutas por categoría, 404, detalle y stock crítico. |
| `pages/AdminProductos.spec.jsx` | 7 | CRUD completo de productos desde el panel, imagen por URL con vista previa, permisos del vendedor. |
| `pages/AdminUsuarios.spec.jsx` | 5 | Listar, crear, editar y eliminar usuarios; protección de la propia cuenta. |
| `pages/Sitio.spec.jsx` | 6 | Nosotros, blogs, contacto, página 404 y acceso al panel sin sesión. |

## 4. Resultados

Última ejecución: **112 de 112 pruebas exitosas**.

| Métrica | Cobertura | Detalle |
| --- | --- | --- |
| Sentencias | **98,11%** | 781 / 796 |
| Ramas | **93,09%** | 553 / 594 |
| Funciones | **98,84%** | 257 / 260 |
| Líneas | **98,70%** | 612 / 620 |

Por carpeta:

| Carpeta | Sentencias | Ramas |
| --- | --- | --- |
| `src/utils` | 99,1% | 97,2% |
| `src/data` | 100% | 100% |
| `src/context` | 97,7% | 93,0% |
| `src/hooks` | 100% | 85,7% |
| `src/components` | 100% | 97,6% |
| `src/components/layout` | 100% | 100% |
| `src/components/admin` | 91,8% | 90,5% |
| `src/pages` | 99,2% | 90,5% |
| `src/pages/admin` | 94,3% | 76,3% |

## 5. Análisis

- Todas las métricas superan con amplitud el mínimo de 60% exigido.
- La lógica de negocio (validaciones, carrito, filtros) está en funciones puras de `src/utils`,
  por eso se prueba de forma aislada y alcanza casi el 100%.
- Lo que queda sin cubrir son ramas secundarias: el cierre de sesión desde el panel, cambiar el
  RUN de un usuario al editarlo y algunos casos de redirección del login.
- `src/main.jsx` no se incluye porque solo monta la aplicación en el navegador; las rutas y
  proveedores que define `App.jsx` sí se prueban.
