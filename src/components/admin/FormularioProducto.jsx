import { useState } from "react";
import CampoFormulario from "../CampoFormulario";
import ImagenProducto from "../ImagenProducto";
import Mensaje from "../Mensaje";
import { useProductos } from "../../context/ProductosContext";
import { useFormulario } from "../../hooks/useFormulario";
import { obtenerTipos } from "../../utils/filtros";

export const PRODUCTO_VACIO = {
    codigo: "", nombre: "", descripcion: "", precio: "", stock: "", stockCritico: "",
    categoria: "", tipo: "", imagen: ""
};

const REGLAS_PRODUCTO = {
    codigo: { tipo: "codigo" },
    nombre: { tipo: "nombre", opciones: { max: 100 } },
    descripcion: { tipo: "descripcion" },
    precio: { tipo: "precio" },
    stock: { tipo: "stock" },
    stockCritico: { tipo: "stockCritico" },
    categoria: { tipo: "seleccion", opciones: { mensaje: "Selecciona una categoria." } },
    tipo: { tipo: "tipoProducto" },
    imagen: { tipo: "imagen" }
};

// Convierte un producto guardado a los valores (texto) del formulario
export function productoAFormulario(producto) {
    return {
        codigo: producto.codigo,
        nombre: producto.nombre,
        descripcion: producto.descripcion || "",
        precio: String(producto.precio),
        stock: String(producto.stock),
        stockCritico: String(producto.stockCritico ?? ""),
        categoria: producto.categoria,
        tipo: producto.tipo || "",
        imagen: producto.imagen || ""
    };
}

// Formulario de producto usado por "Nuevo producto" y "Editar producto".
// onGuardar recibe los valores y devuelve (una promesa de) { ok, mensaje }
export default function FormularioProducto({ inicial = PRODUCTO_VACIO, onGuardar, textoBoton, limpiarAlGuardar = false }) {
    const { productos, categorias } = useProductos();
    const formulario = useFormulario(inicial, REGLAS_PRODUCTO);
    const { valores, cambiar, marcarTocado, estadoCampo } = formulario;
    const [resultado, setResultado] = useState(null);
    const [enviando, setEnviando] = useState(false);

    const props = campo => ({
        id: `producto-${campo}`,
        name: campo,
        value: valores[campo],
        onChange: cambiar,
        onBlur: marcarTocado,
        estado: estadoCampo(campo)
    });

    async function enviar(evento) {
        evento.preventDefault();
        if (!formulario.validarTodo()) {
            setResultado({ ok: false, mensaje: "Revisa los campos marcados en rojo antes de continuar." });
            return;
        }
        setEnviando(true);
        const respuesta = await onGuardar(valores);
        setEnviando(false);
        setResultado(respuesta);
        if (respuesta.ok && limpiarAlGuardar) formulario.reiniciar(PRODUCTO_VACIO);
    }

    return (
        <form className="caja-sesion" onSubmit={enviar} noValidate aria-label="Formulario de producto">
            <div className="row g-3">
                <CampoFormulario {...props("codigo")} etiqueta="Codigo" nota="(obligatorio, min 3)" className="col-12 col-md-4"
                    placeholder="Ej: CAL001" />
                <CampoFormulario {...props("nombre")} etiqueta="Nombre" nota="(obligatorio, max 100)" className="col-12 col-md-8"
                    maxLength={100} placeholder="Ej: Zapatilla Salomon X Ultra 4 GTX" />
                <CampoFormulario {...props("descripcion")} como="textarea" etiqueta="Descripcion" nota="(opcional, max 500)"
                    className="col-12" rows={3} maxLength={500} />
                <CampoFormulario {...props("precio")} etiqueta="Precio" nota="(obligatorio, 0 = FREE)" className="col-12 col-md-4"
                    type="number" min={0} step="any" />
                <CampoFormulario {...props("stock")} etiqueta="Stock" nota="(entero)" className="col-6 col-md-4"
                    type="number" min={0} step={1} />
                <CampoFormulario {...props("stockCritico")} etiqueta="Stock critico" nota="(opcional)" className="col-6 col-md-4"
                    type="number" min={0} step={1} />
                <CampoFormulario {...props("categoria")} como="select" etiqueta="Categoria" className="col-12 col-md-6">
                    <option value="">Selecciona una categoria</option>
                    {categorias.map(c => <option key={c.slug} value={c.nombre}>{c.nombre}</option>)}
                </CampoFormulario>
                <CampoFormulario {...props("tipo")} etiqueta="Tipo de producto" nota="(ej: Carpa, Mochila)"
                    className="col-12 col-md-6" maxLength={50} list="tipos-producto" />
                <datalist id="tipos-producto">
                    {obtenerTipos(productos).map(tipo => <option key={tipo} value={tipo} />)}
                </datalist>

                {/* Imagen por URL con vista previa en vivo */}
                <div className="col-12 col-md-8">
                    <CampoFormulario {...props("imagen")} etiqueta="Imagen (URL)" nota="(opcional)" type="url"
                        placeholder="https://ejemplo.com/foto.jpg" />
                    <small className="text-muted d-block">
                        Pega el enlace de una imagen de internet (https://...) o una ruta de la carpeta public, como img/foto.jpg
                    </small>
                </div>
                <div className="col-12 col-md-4">
                    <span className="form-label fw-bold d-block">Vista previa</span>
                    <div className="caja-imagen vista-previa" data-testid="vista-previa">
                        <ImagenProducto src={estadoCampo("imagen") && !estadoCampo("imagen").valido ? "" : valores.imagen}
                            alt={valores.nombre || "Vista previa del producto"} />
                    </div>
                </div>

                <div className="col-12">
                    <button type="submit" className="btn btn-hike w-100 py-2" disabled={enviando}>
                        <i className="bi bi-save me-1"></i> {enviando ? "Guardando..." : textoBoton}
                    </button>
                </div>
            </div>
            <Mensaje resultado={resultado} />
        </form>
    );
}
