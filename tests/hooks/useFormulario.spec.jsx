import { act, renderHook } from "@testing-library/react";
import { useFormulario } from "../../src/hooks/useFormulario";

const REGLAS = {
    correo: { tipo: "correo" },
    clave: { tipo: "clave" }
};

const evento = (name, value, extra = {}) => ({ target: { name, value, type: "text", ...extra } });

describe("useFormulario", () => {

    it("no muestra errores de un campo hasta que el usuario lo toca", () => {
        const { result } = renderHook(() => useFormulario({ correo: "", clave: "" }, REGLAS));
        expect(result.current.estadoCampo("correo")).toBeNull();

        act(() => result.current.marcarTocado(evento("correo", "")));
        expect(result.current.estadoCampo("correo").mensaje).toBe("El correo es obligatorio.");
    });

    it("actualiza valores y valida en vivo al escribir", () => {
        const { result } = renderHook(() => useFormulario({ correo: "", clave: "", acepto: false }, REGLAS));

        act(() => result.current.cambiar(evento("correo", "luis@duoc.cl")));
        expect(result.current.valores.correo).toBe("luis@duoc.cl");
        expect(result.current.estadoCampo("correo").valido).toBeTrue();

        act(() => result.current.cambiar(evento("acepto", "", { type: "checkbox", checked: true })));
        expect(result.current.valores.acepto).toBeTrue();
    });

    it("validarTodo marca todos los campos y reiniciar los limpia", () => {
        const { result } = renderHook(() => useFormulario({ correo: "a@duoc.cl", clave: "" }, REGLAS));

        let valido;
        act(() => { valido = result.current.validarTodo(); });
        expect(valido).toBeFalse();
        expect(result.current.estadoCampo("clave").valido).toBeFalse();

        act(() => result.current.asignar({ clave: "Hike2026" }));
        act(() => { valido = result.current.validarTodo(); });
        expect(valido).toBeTrue();

        act(() => result.current.reiniciar());
        expect(result.current.valores).toEqual({ correo: "a@duoc.cl", clave: "" });
        expect(result.current.estadoCampo("clave")).toBeNull();
    });
});
