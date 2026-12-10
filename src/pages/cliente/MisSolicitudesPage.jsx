import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';

const COLOR = {
    Pendiente: 'warning text-dark',
    'En camino': 'info text-dark',
    Atendida: 'success',
    Cancelada: 'secondary',
};

export default function MisSolicitudesPage() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [servicios, setServicios] = useState({});
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/solicitudes-movil/mias')
            .then(setSolicitudes)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
        apiFetch('/api/servicios')
            .then((lista) => setServicios(Object.fromEntries(lista.map((s) => [s.id, s.nombre]))))
            .catch(() => {});
    }, []);

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="mb-0">Mis solicitudes</h3>
                <Link to="/mecanico-movil" className="btn btn-autofix fw-bold">Nueva solicitud</Link>
                <Link to="/cliente/solicitudes" className="btn btn-autofix fw-bold">Ver mis solicitudes</Link>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-responsive">
                <table className="table table-striped align-middle border bg-white">
                    <thead className="table-dark">
                    <tr>
                        <th>Fecha</th>
                        <th>Servicio</th>
                        <th>Patente</th>
                        <th>Dirección</th>
                        <th>Estado</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    {cargando ? (
                        <tr><td colSpan={6} className="text-center text-muted py-4">Cargando...</td></tr>
                    ) : solicitudes.length === 0 ? (
                        <tr><td colSpan={6} className="text-center text-muted py-4">Aún no has enviado solicitudes.</td></tr>
                    ) : (
                        solicitudes.map((s) => (
                            <tr key={s.id}>
                                <td className="text-nowrap">{s.fecha}</td>
                                <td>{servicios[s.servicioId] || 'Otro / No sé'}</td>
                                <td className="fw-semibold">{s.patenteVehiculo}</td>
                                <td>{s.direccion}</td>
                                <td><span className={`badge bg-${COLOR[s.estado] || 'secondary'}`}>{s.estado}</span></td>
                                <td className="text-nowrap">
                                    {s.ordenId ? (
                                        <Link to="/cliente/ordenes" className="btn btn-sm btn-outline-dark">
                                            Ver orden y pagar
                                        </Link>
                                    ) : (
                                        <small className="text-muted">Esperando a un mecánico</small>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}