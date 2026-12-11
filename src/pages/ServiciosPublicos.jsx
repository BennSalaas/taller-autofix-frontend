import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { FALLBACK_IMG, obtenerImagenServicio } from '../utils/imagenes.js';
import { clp } from '../utils/formato';

export default function ServiciosPublicos() {
    const [servicios, setServicios] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/servicios')
            .then(setServicios)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    return (
        <div className="container">
            <div className="mb-4">
                <h3 className="mb-1">Nuestros servicios</h3>
                <p className="text-muted mb-0">Tarifas de mano de obra y tiempos estimados.</p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {cargando && <p className="text-muted">Cargando...</p>}
            {!cargando && !error && servicios.length === 0 && (
                <p className="text-muted">Aún no hay servicios publicados.</p>
            )}

            <div className="row g-4">
                {servicios.map((s) => (
                    <div className="col-md-6 col-lg-4" key={s.id}>
                        <div className="card af-card h-100 shadow-sm">
                            <img
                                src={obtenerImagenServicio(s.nombre)}
                                alt={s.nombre}
                                className="card-img-top af-servicio-img"
                                onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold">{s.nombre}</h5>
                                <p className="text-muted small flex-grow-1">{s.descripcion}</p>
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="fw-bold">{clp(s.precioManoObra)}</span>
                                    <span className="badge bg-light text-dark border">
                                        <i className="bi bi-clock me-1"></i>{s.tiempoEstimadoHrs} hrs
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center mt-4">
                <Link to="/mecanico-movil" className="btn btn-autofix fw-bold">
                    Solicitar mecánico móvil
                </Link>
            </div>
        </div>
    );
}