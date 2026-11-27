# Especificación de Requisitos de Software (ERS) — HikeShop

| | |
| --- | --- |
| **Proyecto** | HikeShop — tienda online de trekking y montañismo |
| **Asignatura** | DSY1104 Desarrollo Fullstack II |
| **Autor** | Luis Felipe Mallada |
| **Versión** | 3.0 (Evaluación Parcial 3: integración frontend + backend) |
| **Fecha** | 27/11/2026 |

### Historial de versiones

| Versión | Entrega | Cambios principales |
| --- | --- | --- |
| 1.0 | Evaluación Parcial 1 | Sitio estático en HTML, CSS, JavaScript y Bootstrap. |
| 2.0 | Evaluación Parcial 2 | Migración a React con componentes, rutas, Context API y pruebas con Jasmine + Karma. |
| 3.0 | Evaluación Parcial 3 | Backend Spring Boot + MySQL, API REST versionada con Swagger, autenticación JWT con roles, boletas de compra, restricciones por rol en el frontend y despliegue con Docker en AWS EC2. |

---

## 1. Introducción

### 1.1 Propósito

Este documento define qué debe hacer el sistema HikeShop y con qué condiciones de calidad. Sirve como
acuerdo entre el cliente (la tienda) y el equipo de desarrollo, y como base para diseñar, probar y evaluar
el sistema.

### 1.2 Alcance

HikeShop es una tienda online de implementos de trekking y montañismo. Permite:

- A los **clientes**: ver el catálogo, filtrar productos, armar un carrito, aplicar cupones de descuento,
  registrarse, iniciar sesión y comprar.
- Al **personal**: administrar productos y usuarios y revisar las compras (boletas), según su rol.

El sistema tiene dos partes:

- **Frontend** (React): la tienda y el panel de administración que usa el navegador.
- **Backend** (Spring Boot + MySQL): API REST que guarda los datos, aplica las reglas de negocio y controla el acceso.

Quedan **fuera del alcance**: pagos reales con tarjeta (la compra se registra como boleta, sin pasarela de
pago), despacho y seguimiento de envíos, recuperación de contraseña por correo, y la respuesta a los
mensajes del formulario de contacto.

### 1.3 Definiciones y acrónimos

| Término | Significado |
| --- | --- |
| API REST | Interfaz que permite a otros programas leer y modificar datos mediante peticiones HTTP (GET, POST, PUT, DELETE). |
| JWT | *JSON Web Token*: credencial firmada que prueba quién es el usuario y qué rol tiene. |
| accessToken | JWT de corta duración (30 min) que acompaña cada petición. |
| refreshToken | JWT de larga duración (7 días) que solo sirve para obtener un accessToken nuevo. |
| BCrypt | Algoritmo para guardar contraseñas como *hash* irreversible. |
| CORS | Regla del navegador que define qué sitios pueden llamar a la API. |
| Boleta | Registro de una compra con su detalle de productos. |
| Stock crítico | Cantidad mínima bajo la cual el producto se marca como "últimas unidades". |
| RUN | Rol Único Nacional chileno, escrito sin puntos ni guion (ej: 21456789K). |
| CRUD | Crear, leer, actualizar y eliminar registros. |

### 1.4 Referencias

- DSY1104 — Evaluación Parcial 3: instrucciones (Anexo 1), documentación de APIs (Anexos 2 y 3) y manual de usuario (Anexo 4).
- Indicaciones del docente para EP3 + EFT (login con roles, CRUD REST, persistencia en MySQL, pruebas y despliegue).
- IEEE 830: práctica recomendada para especificaciones de requisitos de software.

### 1.5 Visión general del documento

La sección 2 describe el sistema y sus usuarios. La sección 3 detalla los requisitos funcionales, las
reglas de negocio, los requisitos no funcionales, las interfaces y el modelo de datos. La sección 4 resume
los casos de uso principales y la sección 5 relaciona los requisitos con la pauta de evaluación.

---

## 2. Descripción general

### 2.1 Perspectiva del producto

```
Navegador ──▶ Frontend React (tienda + panel) ──HTTP/JSON + JWT──▶ API REST Spring Boot ──JPA──▶ MySQL
```

- El frontend no guarda datos del negocio: productos, usuarios, boletas y cupones vienen de la API.
  En el navegador solo quedan la sesión (tokens) y el carrito del visitante.
- La API valida los datos, aplica las reglas de negocio y revisa el rol en cada petición.
- Ambos se despliegan en una instancia **AWS EC2** con Docker Compose (MySQL, backend y frontend servido por nginx).

### 2.2 Funciones principales

1. Catálogo público con categorías, búsqueda, filtros y detalle de productos.
2. Carrito de compras con control de stock y cupones de descuento.
3. Registro, inicio y cierre de sesión con JWT; sesión que se mantiene al recargar la página.
4. Compra que genera una boleta y descuenta el stock.
5. Panel de administración: CRUD de productos, CRUD de usuarios (incluye cambiar rol y estado) y consulta de boletas.
6. Restricción de pantallas, acciones y endpoints según el rol.
7. Documentación de la API en Swagger y colección Postman.

### 2.3 Usuarios y roles

| Rol | Descripción | Puede |
| --- | --- | --- |
| Visitante | Persona sin sesión iniciada | Ver la tienda, armar el carrito, registrarse e iniciar sesión. |
| Cliente | Persona registrada en la tienda | Todo lo anterior y comprar. **Solo accede a la tienda.** |
| Vendedor | Personal de ventas | Ver la lista y el detalle de los productos y de las boletas (órdenes). No ve ninguna otra opción del panel. |
| Administrador | Responsable de la tienda | **Acceso total**: CRUD de productos y usuarios, ver boletas. |

### 2.4 Restricciones

- Frontend en **React**; backend en **Spring Boot** con base de datos relacional **MySQL**.
- Comunicación por **API REST** con rutas versionadas (`/api/v1`) y documentadas en **Swagger**.
- Autenticación con **Spring Security + JWT**, con roles.
- Pruebas del frontend con **Jasmine + Karma** (mínimo 10 pruebas significativas e informe de cobertura).
- Credenciales y URLs fuera del código: variables de entorno y archivos `.env` excluidos de Git.
- Despliegue en la nube (AWS EC2) con URL pública para frontend y backend.

### 2.5 Suposiciones y dependencias

- El usuario usa un navegador moderno (Chrome, Edge, Firefox o Safari actualizados).
- El servidor de despliegue tiene Docker y al menos 2 GB de RAM.
- Los precios están en pesos chilenos, sin decimales e IVA incluido.

---

## 3. Requisitos específicos

### 3.1 Requisitos funcionales

#### Tienda

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-01 | El sistema debe mostrar en el inicio un carrusel, las categorías y 8 productos destacados. | Alta |
| RF-02 | El sistema debe listar el catálogo completo y por categoría (`/productos/{categoria}`). | Alta |
| RF-03 | El usuario debe poder buscar por nombre y filtrar por tipo y rango de precio, y ordenar por nombre o precio. | Media |
| RF-04 | El sistema debe mostrar el detalle de un producto con código, precio, stock y aviso de "últimas unidades" cuando el stock esté en nivel crítico. | Alta |
| RF-05 | El usuario debe poder agregar productos al carrito sin superar el stock disponible, cambiar cantidades, quitar productos y vaciar el carrito. | Alta |
| RF-06 | El usuario debe poder aplicar un cupón de descuento válido; el sistema debe informar si el cupón no existe. | Media |
| RF-07 | Para pagar, el usuario debe tener la sesión iniciada; si no la tiene, se le lleva al login y luego vuelve al carrito. | Alta |
| RF-08 | Al pagar, el sistema debe registrar una boleta con su detalle, calcular el total en el servidor y descontar el stock. | Alta |
| RF-09 | El sistema debe mostrar las páginas informativas Nosotros, Blogs (con detalle) y Contacto (formulario validado). | Baja |

#### Cuentas y sesión

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-10 | Un visitante debe poder registrarse como cliente con RUN, nombre, apellidos, correo, contraseña, fecha de nacimiento (opcional), región, comuna y dirección. | Alta |
| RF-11 | Un usuario debe poder iniciar sesión con correo y contraseña; el backend entrega un accessToken y un refreshToken. | Alta |
| RF-12 | La sesión debe mantenerse al recargar la página y renovarse sola mientras el refreshToken esté vigente. | Alta |
| RF-13 | El usuario debe poder cerrar sesión desde la tienda o desde el panel. | Alta |
| RF-14 | Al iniciar sesión, el Administrador y el Vendedor entran al panel; el Cliente vuelve a la tienda. | Media |

#### Panel de administración

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-15 | El panel debe mostrar un inicio con totales: productos, productos en stock crítico, boletas y (solo Administrador) usuarios. | Media |
| RF-16 | El Administrador debe poder listar, crear, editar y eliminar productos, con imagen por URL y vista previa. | Alta |
| RF-17 | El Administrador y el Vendedor deben poder ver el detalle de un producto dentro del panel. | Media |
| RF-18 | El Administrador debe poder listar, crear, editar y eliminar usuarios, asignar su rol y activarlos o desactivarlos. | Alta |
| RF-19 | El Administrador y el Vendedor deben poder listar las boletas y ver el detalle de cada una (cliente, productos, subtotal, descuento y total). | Alta |
| RF-20 | El menú del panel debe mostrar solo las opciones permitidas para el rol de la sesión. | Alta |

#### Acceso y API

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-21 | Las rutas del panel deben redirigir al login si no hay sesión, y fuera del panel si el rol no tiene permiso. | Alta |
| RF-22 | La API debe exponer endpoints CRUD de productos y usuarios, y endpoints de autenticación, categorías, boletas y cupones, bajo `/api/v1`. | Alta |
| RF-23 | La API debe responder con códigos HTTP correctos (200, 201, 204, 400, 401, 403, 404, 409) y un mensaje de error en formato `{ "mensaje": "..." }`. | Alta |
| RF-24 | La API debe estar documentada en Swagger, con opción de probar endpoints protegidos usando un token. | Alta |

### 3.2 Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Solo se aceptan correos `@duoc.cl`, `@profesor.duoc.cl` y `@gmail.com` (máximo 100 caracteres). |
| RN-02 | La contraseña debe tener entre 4 y 10 caracteres y se guarda con hash BCrypt. |
| RN-03 | El RUN se escribe sin puntos ni guion, tiene entre 7 y 9 caracteres y debe tener un dígito verificador válido (módulo 11). |
| RN-04 | El RUN y el correo no se pueden repetir entre usuarios. |
| RN-05 | El registro público siempre crea un usuario con rol Cliente. Solo el Administrador asigna otros roles. |
| RN-06 | Un usuario desactivado no puede iniciar sesión ni renovar su sesión. |
| RN-07 | El Administrador no puede eliminarse, quitarse el rol de Administrador ni desactivarse a sí mismo. |
| RN-08 | Un usuario con compras no se elimina: se desactiva. |
| RN-09 | El código de producto es obligatorio (3 a 20 caracteres) y único. Precio, stock y stock crítico deben ser números mayores o iguales a 0. Un precio 0 se muestra como "FREE". |
| RN-10 | Un producto que aparece en boletas no se elimina: se deja con stock 0. |
| RN-11 | No se pueden comprar más unidades que el stock disponible; si alguien compró antes, la compra se rechaza y el carrito se mantiene. |
| RN-12 | Cupones vigentes: `MALADA33` (33%), `BLACKFRIDAY` (50%) y `XMAS2026` (44%). El descuento se redondea al peso. |
| RN-13 | Los precios, el descuento y el total de la boleta los calcula el servidor; el detalle guarda el precio del momento de la compra. |
| RN-14 | Las fechas de las boletas se registran en hora de Chile (America/Santiago). |

### 3.3 Requisitos no funcionales

| ID | Tipo | Requisito |
| --- | --- | --- |
| RNF-01 | Seguridad | Las contraseñas nunca se guardan ni se devuelven en texto plano (BCrypt). |
| RNF-02 | Seguridad | Toda ruta protegida valida el JWT (firma HS256, emisor, expiración y tipo) y el rol en el backend; el frontend no es la única barrera. |
| RNF-03 | Seguridad | La clave JWT, la contraseña de la base de datos y las URLs se configuran por variables de entorno; ningún `.env` se sube al repositorio. |
| RNF-04 | Seguridad | CORS solo permite el origen del frontend configurado. |
| RNF-05 | Rendimiento | El catálogo se carga una vez por visita (productos y categorías en paralelo) y las operaciones CRUD actualizan la lista sin recargarla completa. Las respuestas de la API en condiciones normales deben llegar en menos de 1 segundo. |
| RNF-06 | Usabilidad | La interfaz muestra estados de carga ("Cargando...") y errores con mensajes claros y opción de reintentar; los botones se deshabilitan mientras se envía un formulario. |
| RNF-07 | Usabilidad | Los formularios validan en vivo y explican cada error antes de enviar. |
| RNF-08 | Compatibilidad | Diseño responsivo con Bootstrap para celular, tablet y escritorio. |
| RNF-09 | Mantenibilidad | El backend se organiza en capas (controller, service, repository, model). El frontend separa componentes, contextos y la capa de servicios `services/api.js`. |
| RNF-10 | Calidad | Pruebas automatizadas: integración de la API con JUnit + MockMvc y pruebas del frontend con Jasmine + Karma con cobertura mayor a 60%. |
| RNF-11 | Portabilidad | El sistema completo se levanta con `docker compose up -d --build` en un servidor Linux con Docker. |
| RNF-12 | Disponibilidad | Los contenedores se reinician solos ante fallas (`restart: unless-stopped`) y los datos de MySQL persisten en un volumen. |

### 3.4 Interfaces

- **Interfaz de usuario:** tienda (Inicio, Productos, Detalle, Nosotros, Blogs, Contacto, Login/Registro, Carrito) y
  panel (Inicio, Productos, Detalle de producto, Nuevo/Editar producto, Boletas, Detalle de boleta, Usuarios,
  Nuevo/Editar usuario). Paleta blanco y café, tipografías Oswald y Nunito Sans.
- **Interfaz de software:** API REST JSON bajo `/api/v1`, documentada en Swagger (`/swagger-ui.html`).
  Detalle completo en *Documentacion_APIs_HikeShop.xlsx* y *Documento_APIs_Integracion_HikeShop.docx* (repositorio backend).
- **Interfaz de comunicación:** HTTP con JSON. Las rutas protegidas reciben `Authorization: Bearer <accessToken>`.

### 3.5 Modelo de datos

`USUARIO 1──N BOLETA 1──N DETALLE_BOLETA N──1 PRODUCTO N──1 CATEGORIA`

| Tabla | Campos principales |
| --- | --- |
| usuario | id, run (único), nombre, apellidos, correo (único), clave (BCrypt), fecha_nacimiento, rol, activo, region, comuna, direccion |
| categoria | id, nombre (único), slug (único), icono, descripcion, resumen |
| producto | id, codigo (único), nombre, categoria_id, tipo, descripcion, precio, stock, stock_critico, imagen |
| boleta | id, usuario_id, fecha, subtotal, descuento, total, cupon |
| detalle_boleta | id, boleta_id, producto_id, cantidad, precio_unitario, subtotal |

---

## 4. Casos de uso principales

| ID | Caso de uso | Actor | Flujo principal | Alternativas |
| --- | --- | --- | --- | --- |
| CU-01 | Registrarse | Visitante | Completa el formulario de registro → la API valida y crea un Cliente → se muestra "Cuenta creada". | Datos inválidos (400) o RUN/correo repetido (409): se muestra el mensaje. |
| CU-02 | Iniciar sesión | Todos | Ingresa correo y contraseña → la API entrega tokens → se guarda la sesión → entra al panel o a la tienda según su rol. | Credenciales incorrectas (401) o cuenta desactivada (403). |
| CU-03 | Comprar | Cliente | Agrega productos → aplica cupón (opcional) → paga → la API crea la boleta y descuenta stock → se muestra el N° de boleta y el total. | Sin sesión: va al login y vuelve. Sin stock (409): el carrito se mantiene. |
| CU-04 | Administrar productos | Administrador | Lista, crea, edita (incluida la imagen) o elimina productos desde el panel. | Código repetido (409); producto con ventas no se elimina (409). |
| CU-05 | Administrar usuarios | Administrador | Lista, crea, edita datos, rol y estado, o elimina usuarios. | Duplicados (409); no puede quitarse su propio rol ni eliminarse (400). |
| CU-06 | Revisar boletas | Administrador, Vendedor | Abre Boletas → ve la lista → abre el detalle de una boleta. | Cliente que intenta entrar: vuelve a la tienda con un aviso. |
| CU-07 | Renovar sesión | Sistema | El accessToken vence → el frontend pide `/auth/refresh` → repite la petición. | refreshToken vencido o usuario desactivado: se cierra la sesión. |

---

## 5. Trazabilidad con la pauta de evaluación

| Indicador | Requisitos | Dónde se cumple |
| --- | --- | --- |
| IE3.1.1 Backend con base de datos, lógica de negocio y modelos | RF-08, RF-22, RN-01 a RN-14, sección 3.5 | Repositorio backend: `model/`, `repository/`, `service/`; MySQL |
| IE3.2.1 API REST CRUD con Swagger | RF-22, RF-23, RF-24 | `controller/`, `/swagger-ui.html`, colección Postman |
| IE3.2.2 Integración backend–frontend | RF-01 a RF-19, RNF-05, RNF-06 | `src/services/api.js`, contextos del frontend, Documento de APIs e Integración |
| IE3.3.1 Autenticación con roles y JWT | RF-11, RF-12, RNF-01 a RNF-04 | `SecurityConfig`, `TokenService`, `AuthService` |
| IE3.3.2 Gestión de sesión en el frontend | RF-12, RF-13, CU-07 | `AuthContext`, `services/api.js` (sesión en localStorage, renovación automática) |
| IE3.3.3 Restricciones de acceso en el frontend | RF-14, RF-20, RF-21 | `RutaProtegida`, `AdminLayout`, rutas de `App.jsx` |

---

## 6. Herramientas y tecnologías

| Capa | Herramientas |
| --- | --- |
| Frontend | React 18, React Router 6, Vite, Bootstrap 5, Bootstrap Icons |
| Backend | Java 17, Spring Boot 3.5 (Web, Data JPA, Validation, Security, OAuth2 Resource Server), springdoc-openapi, Lombok |
| Base de datos | MySQL 8 (H2 en memoria para las pruebas del backend) |
| Pruebas | Jasmine, Karma, Testing Library, karma-coverage (frontend); JUnit 5, MockMvc (backend); Postman / newman |
| Despliegue | Docker, Docker Compose, nginx, AWS EC2 |
| Control de versiones | Git y GitHub (repositorios HikeProShop y HikeProShopBackend) |
