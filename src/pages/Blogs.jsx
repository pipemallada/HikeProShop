import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";
import ImagenProducto from "../components/ImagenProducto";

export default function Blogs() {
    return (
        <>
            <section className="caja-vidrio text-center p-4 mb-4">
                <h1 className="fw-bold"><i className="bi bi-newspaper me-3"></i>Blog HikeShop</h1>
                <p className="mb-0">Guias de rutas, consejos de equipo y datos para disfrutar la montaña con seguridad.</p>
            </section>

            <section className="row g-4">
                {blogs.map(blog => (
                    <div className="col-12 col-md-6" key={blog.slug}>
                        <article className="card-producto h-100">
                            <div className="caja-imagen-blog">
                                <ImagenProducto src={blog.imagen} alt={blog.titulo} />
                            </div>
                            <div className="card-body">
                                <span className="badge badge-hike mb-2">{blog.etiqueta}</span>
                                <h2 className="h5 fw-bold">{blog.titulo}</h2>
                                <p>{blog.resumen}</p>
                                <Link to={`/blogs/${blog.slug}`} className="btn btn-hike">Leer mas</Link>
                            </div>
                        </article>
                    </div>
                ))}
            </section>
        </>
    );
}
