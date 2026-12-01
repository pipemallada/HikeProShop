import { Link, useParams } from "react-router-dom";
import { buscarBlog } from "../data/blogs";
import ImagenProducto from "../components/ImagenProducto";
import NoEncontrado from "./NoEncontrado";

// Item de lista con una parte inicial en negrita (opcional)
function ItemLista({ item }) {
    return (
        <li>
            {item.destacado && <><strong>{item.destacado}</strong>{" "}</>}
            {item.texto}
        </li>
    );
}

// Dibuja un bloque de contenido segun su tipo
function Bloque({ bloque }) {
    if (bloque.tipo === "h2") return <h2 className="h4 fw-bold mt-4">{bloque.texto}</h2>;
    if (bloque.tipo === "ul") return <ul>{bloque.items.map(item => <ItemLista key={item.texto} item={item} />)}</ul>;
    if (bloque.tipo === "ol") return <ol>{bloque.items.map(item => <ItemLista key={item.texto} item={item} />)}</ol>;
    return <p>{bloque.texto}</p>;
}

export default function BlogDetalle() {
    const { slug } = useParams();
    const blog = buscarBlog(slug);

    if (!blog) return <NoEncontrado />;

    return (
        <article className="caja-vidrio p-4 mb-4">
            <span className="badge badge-hike mb-2">{blog.etiqueta}</span>
            <h1 className="fw-bold">{blog.titulo}</h1>

            <div className="caja-imagen-blog caja-imagen-blog-grande mt-4 mb-2">
                <ImagenProducto src={blog.imagen} alt={blog.titulo} />
            </div>
            {blog.credito && (
                <p className="small text-muted mb-4">
                    Foto: <a href={blog.credito.url} target="_blank" rel="noreferrer">{blog.credito.texto}</a>
                </p>
            )}

            {blog.bloques.map((bloque, indice) => <Bloque key={indice} bloque={bloque} />)}

            <Link to="/blogs" className="btn btn-hike-claro mt-3">
                <i className="bi bi-arrow-left me-1"></i>Volver a los blogs
            </Link>
        </article>
    );
}
