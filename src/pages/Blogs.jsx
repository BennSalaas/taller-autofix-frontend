import { Link, useParams } from 'react-router-dom';

export const BLOGS = [
    {
        id: 1,
        titulo: 'Cada cuántos kilómetros cambiar el aceite',
        resumen: 'Qué dice el fabricante y cómo influye tu forma de manejar.',
        contenido:
            'El cambio de aceite depende del tipo de motor y de aceite. En uso normal se recomienda entre 5.000 y 10.000 km con aceite sintético. En ciudad, con tráfico pesado o trayectos cortos, conviene acortar ese intervalo. Revisa siempre el manual del vehículo y cambia también el filtro de aceite en cada servicio.',
        icono: 'bi-droplet-half',
    },
    {
        id: 2,
        titulo: 'Señales de que tus frenos necesitan revisión',
        resumen: 'Ruidos, vibraciones y pedal blando: cuándo no esperar más.',
        contenido:
            'Un chirrido agudo al frenar suele indicar pastillas gastadas. Si el pedal se siente blando, el vehículo se desvía al frenar o aparece vibración en el volante, acude al taller de inmediato. Revisar los frenos a tiempo evita dañar los discos y reduce el costo de la reparación.',
        icono: 'bi-exclamation-octagon',
    },
];

export function BlogsPage() {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Noticias importantes</h2>
            <div className="row g-4">
                {BLOGS.map((b) => (
                    <div className="col-md-6" key={b.id}>
                        <div className="card h-100 shadow-sm">
                            <div className="bg-secondary-subtle text-center py-5">
                                <i className={`bi ${b.icono} display-3`}></i>
                            </div>
                            <div className="card-body">
                                <h5>{b.titulo}</h5>
                                <p className="text-muted">{b.resumen}</p>
                                <Link to={`/blogs/${b.id}`} className="btn btn-primary">Ver caso</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function BlogDetalle() {
    const { id } = useParams();
    const blog = BLOGS.find((b) => String(b.id) === id);

    if (!blog) {
        return (
            <div className="container py-5">
                <p>No se encontró la noticia.</p>
                <Link to="/blogs">Volver a blogs</Link>
            </div>
        );
    }

    return (
        <div className="container py-5" style={{ maxWidth: 800 }}>
            <div className="bg-secondary-subtle text-center py-5 mb-4">
                <i className={`bi ${blog.icono} display-1`}></i>
            </div>
            <h2>{blog.titulo}</h2>
            <p className="mt-3">{blog.contenido}</p>
            <Link to="/blogs">Volver a blogs</Link>
        </div>
    );
}