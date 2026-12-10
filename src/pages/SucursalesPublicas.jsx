import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiFetch';
import { HORARIO } from '../utils/contacto';

export default function SucursalesPublicas() {
    const [sucursales, setSucursales] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/sucursales')
            .then(setSucursales)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    const mapa = (s) =>
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.direccion}, ${s.comuna}`)}`;

    return (
        <div className="container">
            <div className="mb-4">
                <h3 className="mb-1">Sucursales</h3>
                <p className="text-muted mb-0">Atención {HORARIO}.</p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {cargando && <p className="text-muted">Cargando...</p>}
            {!cargando && !error && sucursales.length === 0 && (
                <p className="text-muted">Aún no hay sucursales publicadas.</p>
            )}

            <div className="row g-4">
                {sucursales.map((s) => (
                    <div className="col-md-6" key={s.id}>
                        <div className="card af-card h-100 shadow-sm">
                            <div className="card-body">
                                <h5 className="fw-bold">
                                    <i className="bi bi-geo-alt-fill text-warning me-2"></i>{s.nombre}
                                </h5>
                                <p className="mb-1">{s.direccion}, {s.comuna}</p>
                                {s.telefono && (
                                    <p className="mb-2 text-muted">
                                        <i className="bi bi-telephone me-1"></i>{s.telefono}
                                    </p>
                                )}
                                <a href={mapa(s)} target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-sm">
                                    Ver en el mapa
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}