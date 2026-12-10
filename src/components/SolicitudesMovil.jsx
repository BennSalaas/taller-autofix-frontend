import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';

const ESTADOS = ['Pendiente', 'En camino', 'Atendida', 'Cancelada'];
const COLOR = {
    Pendiente: 'warning text-dark',
    'En camino': 'info text-dark',
    Atendida: 'success',
    Cancelada: 'secondary',
};

export default function SolicitudesMovil() {
    const esMecanico = localStorage.getItem('rol') === 'MECANICO';
    const [solicitudes, setSolicitudes] = useState([]);
    const [servicios, setServicios] = useState({});
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/solicitudes-movil')
            .then(setSolicitudes)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
        apiFetch('/api/servicios')
            .then((lista) => setServicios(Object.fromEntries(lista.map((s) => [s.id, s.nombre]))))
            .catch(() => {});
    }, []);

    const reemplazar = (actualizada) =>
        setSolicitudes((prev) => prev.map((s) => (s.id === actualizada.id ? actualizada : s)));

    const cambiarEstado = async (id, estado) => {
        setError('');
        try {
            reemplazar(await apiFetch(`/api/solicitudes-movil/${id}/estado`, {
                method: 'PATCH',
                body: JSON.stringify({ estado }),
            }));
        } catch (err) {
            setError(err.message);
        }
    };

    const aceptar = async (id) => {
        setError('');
        try {
            reemplazar(await apiFetch(`/api/mecanico/solicitudes/${id}/aceptar`, { method: 'POST' }));
        } catch (err) {
            setError(err.message);
        }
    };

    const ordenadas = [...solicitudes].sort((a, b) => b.id - a.id);

    return (
        <>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-responsive">
                <table className="table table-striped align-middle border bg-white">
                    <thead className="table-dark">
                    <tr>
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Patente</th>
                        <th>Servicio</th>
                        <th>Dirección</th>
                        <th>Problema</th>
                        <th>Estado</th>
                    </tr>
                    </thead>
                    <tbody>
                    {cargando ? (
                        <tr><td colSpan={7} className="text-center text-muted py-4">Cargando...</td></tr>
                    ) : ordenadas.length === 0 ? (
                        <tr><td colSpan={7} className="text-center text-muted py-4">No hay solicitudes.</td></tr>
                    ) : (
                        ordenadas.map((s) => (
                            <tr key={s.id}>
                                <td className="text-nowrap">{s.fecha}</td>
                                <td>
                                    {s.cliente ? `${s.cliente.nombre} ${s.cliente.apellidos}` : s.username}
                                    {s.cliente?.telefono && (
                                        <div>
                                            <a href={`tel:${s.cliente.telefono}`} className="small">
                                                <i className="bi bi-telephone me-1"></i>{s.cliente.telefono}
                                            </a>
                                        </div>
                                    )}
                                </td>
                                <td className="fw-semibold">{s.patenteVehiculo}</td>
                                <td>{servicios[s.servicioId] || 'Otro / No sé'}</td>
                                <td>{s.direccion}</td>
                                <td>{s.descripcion}</td>
                                <td style={{ minWidth: 170 }}>
                                    <span className={`badge bg-${COLOR[s.estado] || 'secondary'} mb-1`}>{s.estado}</span>
                                    {esMecanico && s.estado === 'Pendiente' ? (
                                        <button className="btn btn-sm btn-autofix fw-bold w-100" onClick={() => aceptar(s.id)}>
                                            Aceptar servicio
                                        </button>
                                    ) : (
                                        <select
                                            className="form-select form-select-sm"
                                            value={s.estado}
                                            onChange={(e) => cambiarEstado(s.id, e.target.value)}
                                        >
                                            {ESTADOS.map((e) => <option key={e}>{e}</option>)}
                                        </select>
                                    )}
                                    {esMecanico && s.ordenId && (
                                        <Link to={`/mecanico/orden/${s.ordenId}`} className="btn btn-sm btn-outline-dark w-100 mt-1">
                                            Repuestos y cobro
                                        </Link>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </>
    );
}