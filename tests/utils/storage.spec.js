import { CLAVES, borrar, guardar, leer } from "../../src/utils/storage";

describe("Acceso a localStorage", () => {

    beforeEach(() => window.localStorage.clear());

    it("guarda y lee valores como JSON", () => {
        expect(guardar(CLAVES.cupon, { codigo: "MALADA33", descuento: 33 })).toBeTrue();
        expect(leer(CLAVES.cupon)).toEqual({ codigo: "MALADA33", descuento: 33 });
        borrar(CLAVES.cupon);
        expect(leer(CLAVES.cupon, "vacio")).toBe("vacio");
    });

    it("devuelve el valor por defecto si el JSON guardado esta corrupto", () => {
        window.localStorage.setItem(CLAVES.carrito, "{esto no es json");
        expect(leer(CLAVES.carrito, [])).toEqual([]);
    });

    // Mocks: se simula un localStorage que falla (modo privado o cuota llena)
    it("no rompe la tienda si localStorage lanza errores", () => {
        spyOn(Storage.prototype, "getItem").and.throwError("bloqueado");
        spyOn(Storage.prototype, "setItem").and.throwError("cuota llena");
        spyOn(Storage.prototype, "removeItem").and.throwError("bloqueado");

        expect(leer(CLAVES.usuarios, [])).toEqual([]);
        expect(guardar(CLAVES.usuarios, [])).toBeFalse();
        expect(() => borrar(CLAVES.usuarios)).not.toThrow();
        expect(Storage.prototype.setItem).toHaveBeenCalledWith(CLAVES.usuarios, "[]");
    });
});
