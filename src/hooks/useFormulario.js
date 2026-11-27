// ============================================================
// HikeShop - Hook para manejar formularios controlados
// Guarda los valores en el estado, valida en vivo cada campo que el
// usuario ya toco y valida todo junto al enviar.
// ============================================================

import { useState } from "react";
import { validarFormulario } from "../utils/validaciones";

export function useFormulario(valoresIniciales, reglas) {
    const [valores, setValores] = useState(valoresIniciales);
    const [tocados, setTocados] = useState({});

    // Se recalcula en cada render: siempre refleja los valores actuales
    const { resultados } = validarFormulario(reglas, valores);

    function cambiar(evento) {
        const { name, value, type, checked } = evento.target;
        setValores(actuales => ({ ...actuales, [name]: type === "checkbox" ? checked : value }));
        setTocados(actuales => ({ ...actuales, [name]: true }));
    }

    function marcarTocado(evento) {
        const { name } = evento.target;
        setTocados(actuales => ({ ...actuales, [name]: true }));
    }

    function asignar(cambios) {
        setValores(actuales => ({ ...actuales, ...cambios }));
    }

    // Marca todos los campos como tocados y dice si el formulario es valido
    function validarTodo() {
        const todos = {};
        Object.keys(reglas).forEach(campo => { todos[campo] = true; });
        setTocados(todos);
        return validarFormulario(reglas, valores).valido;
    }

    function reiniciar(nuevos = valoresIniciales) {
        setValores(nuevos);
        setTocados({});
    }

    // Estado de un campo para pintarlo (null si todavia no se toca)
    function estadoCampo(campo) {
        return tocados[campo] ? resultados[campo] || null : null;
    }

    return { valores, cambiar, marcarTocado, asignar, validarTodo, reiniciar, estadoCampo };
}
