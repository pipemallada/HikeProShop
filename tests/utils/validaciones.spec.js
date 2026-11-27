import { correoEsValido, runEsValido, urlImagenEsValida, validarCampo, validarFormulario } from "../../src/utils/validaciones";

describe("Validaciones de formularios", () => {

    describe("correoEsValido", () => {
        it("acepta solo los dominios permitidos", () => {
            expect(correoEsValido("pipemallada@duoc.cl")).toBeTrue();
            expect(correoEsValido("profe@profesor.duoc.cl")).toBeTrue();
            expect(correoEsValido("CAMILA@GMAIL.COM")).toBeTrue();
            expect(correoEsValido("alguien@hotmail.com")).toBeFalse();
            expect(correoEsValido("@duoc.cl")).toBeFalse();
            expect(correoEsValido("")).toBeFalse();
        });
    });

    describe("runEsValido (modulo 11)", () => {
        it("acepta RUN con digito verificador correcto, incluido K y 0", () => {
            expect(runEsValido("190110222")).toBeTrue();
            expect(runEsValido("212345679")).toBeTrue();
            expect(runEsValido("10000013K")).toBeTrue();
            expect(runEsValido("111111111")).toBeTrue();
        });

        it("rechaza digito incorrecto, largo invalido o letras en el cuerpo", () => {
            expect(runEsValido("190110223")).toBeFalse();
            expect(runEsValido("12345")).toBeFalse();
            expect(runEsValido("1234567890")).toBeFalse();
            expect(runEsValido("12A456785")).toBeFalse();
        });
    });

    describe("urlImagenEsValida", () => {
        it("acepta URLs http(s) y rutas locales de imagen", () => {
            expect(urlImagenEsValida("https://ejemplo.com/foto.jpg")).toBeTrue();
            expect(urlImagenEsValida("http://localhost:5173/img/a.png")).toBeTrue();
            expect(urlImagenEsValida("img/productos/carpa.webp")).toBeTrue();
            expect(urlImagenEsValida("/img/bota.JPEG")).toBeTrue();
        });

        it("rechaza textos que no son una imagen ni una URL", () => {
            expect(urlImagenEsValida("")).toBeFalse();
            expect(urlImagenEsValida("foto")).toBeFalse();
            expect(urlImagenEsValida("https://sin-punto")).toBeFalse();
            expect(urlImagenEsValida("C:\\Users\\foto.png")).toBeFalse();
            expect(urlImagenEsValida("documento.pdf")).toBeFalse();
        });
    });

    describe("validarCampo", () => {
        it("valida el correo obligatorio y el opcional", () => {
            expect(validarCampo("correo", "").valido).toBeFalse();
            expect(validarCampo("correo", "", { opcional: true }).valido).toBeTrue();
            expect(validarCampo("correo", "x@yahoo.com").mensaje).toContain("Solo se aceptan");
            expect(validarCampo("correo", "a".repeat(95) + "@duoc.cl").mensaje).toContain("100 caracteres");
            expect(validarCampo("correo", "a@duoc.cl")).toEqual({ valido: true, mensaje: "Correo valido." });
        });

        it("exige una contraseña de 4 a 10 caracteres y que la repeticion coincida", () => {
            expect(validarCampo("clave", "").valido).toBeFalse();
            expect(validarCampo("clave", "abc").valido).toBeFalse();
            expect(validarCampo("clave", "abcdefghijk").valido).toBeFalse();
            expect(validarCampo("clave", "Hike2026").valido).toBeTrue();
            expect(validarCampo("clave2", "").valido).toBeFalse();
            expect(validarCampo("clave2", "otra", { original: "Hike2026" }).mensaje).toBe("Las contraseñas no coinciden.");
            expect(validarCampo("clave2", "Hike2026", { original: "Hike2026" }).valido).toBeTrue();
        });

        it("explica por que un RUN no es valido", () => {
            expect(validarCampo("run", "").mensaje).toBe("El RUN es obligatorio.");
            expect(validarCampo("run", "19.011.022-2").mensaje).toContain("sin puntos ni guion");
            expect(validarCampo("run", "123").mensaje).toContain("entre 7 y 9");
            expect(validarCampo("run", "190110223").mensaje).toContain("digito verificador");
            expect(validarCampo("run", "190110222").valido).toBeTrue();
        });

        it("respeta los largos maximos de nombre, apellidos, direccion y comentario", () => {
            expect(validarCampo("nombre", "").valido).toBeFalse();
            expect(validarCampo("nombre", "a".repeat(51)).valido).toBeFalse();
            expect(validarCampo("nombre", "a".repeat(51), { max: 100 }).valido).toBeTrue();
            expect(validarCampo("apellidos", "").valido).toBeFalse();
            expect(validarCampo("apellidos", "a".repeat(101)).valido).toBeFalse();
            expect(validarCampo("apellidos", "Mallada").valido).toBeTrue();
            expect(validarCampo("direccion", "").valido).toBeFalse();
            expect(validarCampo("direccion", "a".repeat(301)).valido).toBeFalse();
            expect(validarCampo("direccion", "Av. 1").valido).toBeTrue();
            expect(validarCampo("comentario", "").valido).toBeFalse();
            expect(validarCampo("comentario", "a".repeat(501)).valido).toBeFalse();
            expect(validarCampo("comentario", "hola").mensaje).toBe("Te quedan 496 caracteres.");
        });

        it("valida los campos numericos del producto", () => {
            expect(validarCampo("precio", "").valido).toBeFalse();
            expect(validarCampo("precio", "abc").valido).toBeFalse();
            expect(validarCampo("precio", "-1").valido).toBeFalse();
            expect(validarCampo("precio", "0").mensaje).toContain("FREE");
            expect(validarCampo("precio", "15990").valido).toBeTrue();
            expect(validarCampo("stock", "").valido).toBeFalse();
            expect(validarCampo("stock", "2.5").mensaje).toContain("entero");
            expect(validarCampo("stock", "-3").valido).toBeFalse();
            expect(validarCampo("stock", "x").valido).toBeFalse();
            expect(validarCampo("stock", "10").valido).toBeTrue();
            expect(validarCampo("stockCritico", "").valido).toBeTrue();
            expect(validarCampo("stockCritico", "1.5").mensaje).toBe("El stock critico debe ser un numero entero.");
        });

        it("valida codigo, tipo, descripcion, selects e imagen del producto", () => {
            expect(validarCampo("codigo", "").valido).toBeFalse();
            expect(validarCampo("codigo", "AB").valido).toBeFalse();
            expect(validarCampo("codigo", "CAL009").valido).toBeTrue();
            expect(validarCampo("tipoProducto", "").valido).toBeFalse();
            expect(validarCampo("tipoProducto", "a".repeat(51)).valido).toBeFalse();
            expect(validarCampo("tipoProducto", "Carpa").valido).toBeTrue();
            expect(validarCampo("descripcion", "").valido).toBeTrue();
            expect(validarCampo("descripcion", "a".repeat(501)).valido).toBeFalse();
            expect(validarCampo("descripcion", "abc").mensaje).toContain("497");
            expect(validarCampo("seleccion", "", { mensaje: "Selecciona tu region." }).mensaje).toBe("Selecciona tu region.");
            expect(validarCampo("seleccion", "").mensaje).toBe("Selecciona una opcion.");
            expect(validarCampo("seleccion", "Calzado").valido).toBeTrue();
            expect(validarCampo("imagen", "").valido).toBeTrue();
            expect(validarCampo("imagen", "no es url").valido).toBeFalse();
            expect(validarCampo("imagen", "https://a.com/" + "x".repeat(500) + ".jpg").valido).toBeFalse();
            expect(validarCampo("imagen", "https://cdn.ejemplo.cl/carpa.png")).toEqual({ valido: true, mensaje: "URL valida." });
            expect(validarCampo("desconocido", "lo que sea").valido).toBeTrue();
        });
    });

    describe("validarFormulario", () => {
        it("valida todos los campos y pasa las opciones que dependen de otros valores", () => {
            const reglas = {
                clave: { tipo: "clave" },
                clave2: { tipo: "clave2", opciones: valores => ({ original: valores.clave }) },
                nombre: { tipo: "nombre", opciones: { max: 5 } }
            };

            const malo = validarFormulario(reglas, { clave: "Hike2026", clave2: "Hike2027", nombre: "Luis Felipe" });
            expect(malo.valido).toBeFalse();
            expect(malo.resultados.clave.valido).toBeTrue();
            expect(malo.resultados.clave2.valido).toBeFalse();
            expect(malo.resultados.nombre.valido).toBeFalse();

            const bueno = validarFormulario(reglas, { clave: "Hike2026", clave2: "Hike2026", nombre: "Luis" });
            expect(bueno.valido).toBeTrue();
        });
    });
});
