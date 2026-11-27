import { productosIniciales } from "../../src/data/productos";
import { buscarCupon } from "../../src/data/cupones";
import { comunasDeRegion } from "../../src/data/regiones";
import { buscarBlog } from "../../src/data/blogs";
import { FILTROS_INICIALES, filtrarProductos, obtenerTipos, productosDeCategoria } from "../../src/utils/filtros";
import { formatearPrecio, normalizar, rutaImagen } from "../../src/utils/formato";

describe("Filtros del catalogo", () => {

    it("separa los 30 productos en sus 4 categorias", () => {
        expect(productosDeCategoria(productosIniciales).length).toBe(30);
        expect(productosDeCategoria(productosIniciales, "Calzado").length).toBe(7);
        expect(productosDeCategoria(productosIniciales, "vestuario").length).toBe(8);
        expect(productosDeCategoria(productosIniciales, "Camping").length).toBe(8);
        expect(productosDeCategoria(productosIniciales, "Equipamiento").length).toBe(7);
    });

    it("busca por nombre sin importar mayusculas ni tildes", () => {
        const resultado = filtrarProductos(productosIniciales, { ...FILTROS_INICIALES, texto: "TÉRMO" });
        expect(resultado.map(p => p.codigo)).toEqual(["CAM006", "CAM007"]);
    });

    it("filtra por tipo y por rango de precio", () => {
        expect(filtrarProductos(productosIniciales, { ...FILTROS_INICIALES, tipo: "Carpa" }).length).toBe(3);
        const caros = filtrarProductos(productosIniciales, { ...FILTROS_INICIALES, precio: "300000-99999999" });
        expect(caros.every(p => p.precio >= 300000)).toBeTrue();
        expect(caros.length).toBe(2);
    });

    it("ordena por nombre y por precio", () => {
        const opciones = orden => filtrarProductos(productosIniciales, { ...FILTROS_INICIALES, orden });
        expect(opciones("menor")[0].codigo).toBe("VES007");
        expect(opciones("mayor")[0].codigo).toBe("CAL005");
        expect(opciones("az")[0].nombre.localeCompare(opciones("az")[1].nombre)).toBeLessThan(0);
        expect(opciones("za")[0].nombre.localeCompare(opciones("za")[1].nombre)).toBeGreaterThan(0);
    });

    it("lista los tipos sin repetir y ordenados", () => {
        const tipos = obtenerTipos(productosDeCategoria(productosIniciales, "Camping"));
        expect(tipos).toEqual(["Carpa", "Cocinilla", "Colchoneta", "Saco de Dormir", "Termo"]);
    });
});

describe("Formato y datos auxiliares", () => {

    it("formatea precios en pesos chilenos y marca FREE el precio 0", () => {
        expect(formatearPrecio(159990)).toBe("$159.990");
        expect(formatearPrecio(0)).toBe("FREE");
        expect(formatearPrecio("abc")).toBe("FREE");
    });

    it("deja absolutas las rutas locales de imagen y respeta las URL", () => {
        expect(rutaImagen("")).toBe("");
        expect(rutaImagen("img/carpa.jpg")).toBe("/img/carpa.jpg");
        expect(rutaImagen("./img/carpa.jpg")).toBe("/img/carpa.jpg");
        expect(rutaImagen("/img/carpa.jpg")).toBe("/img/carpa.jpg");
        expect(rutaImagen("https://a.com/b.png")).toBe("https://a.com/b.png");
    });

    it("normaliza textos para comparar", () => {
        expect(normalizar("  Montaña Ñuñoa ")).toBe("montana nunoa");
        expect(normalizar(null)).toBe("");
    });

    it("busca cupones, comunas y blogs", () => {
        expect(buscarCupon(" xmas2026 ")).toEqual({ codigo: "XMAS2026", descuento: 44 });
        expect(buscarCupon("FELIZ18")).toBeNull();
        expect(buscarCupon(undefined)).toBeNull();
        expect(comunasDeRegion("Región Metropolitana")).toContain("Providencia");
        expect(comunasDeRegion("No existe")).toEqual([]);
        expect(buscarBlog("base-torres-del-paine").titulo).toContain("Torres del Paine");
        expect(buscarBlog("otro")).toBeNull();
    });
});
