import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import SolicitudesMovil from '../../components/SolicitudesMovil';
import { clp } from '../../utils/formato';

const ESTADOS_ORDEN = ['Pendiente', 'En Proceso', 'Listo', 'Entregado'];

function MisOrdenes() {
    const [ordenes, setOrdenes] = useState([]);
    const [servicios, setServicios] = useState({});
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/ordenes/mias')
            .then(setOrdenes)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
        apiFetch('/api/servicios')
            .then((lista) => setServicios(Object.fromEntries(lista.map((s) => [s.id, s.nombre]))))
            .catch(() => {});
    }, []);

    const cambiarEstado = async (id, estado) => {
        setError('');
        try {
            const actualizada = await apiFetch(`/api/ordenes/${id}/estado`, {
                method: 'PATCH',
                body: JSON.stringify({ estado }),
            });
            setOrdenes((prev) => prev.map((o) => (o.id === id ? actualizada : o)));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-responsive">
                <table className="table table-striped align-middle border bg-white">
                    <thead className="table-dark">
                    <tr>
                        <th>Código</th>
                        <th>Ingreso</th>
                        <th>Vehículo</th>
                        <th>Servicio</th>
                        <th>Diagnóstico</th>
                        <th className="text-end">Total</th>
                        <th>Estado</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    {cargando ? (
                        <tr><td colSpan={8} className="text-center text-muted py-4">Cargando...</td></tr>
                    ) : ordenes.length === 0 ? (
                        <tr><td colSpan={8} className="text-center text-muted py-4">No tienes órdenes asignadas.</td></tr>
                    ) : (
                        ordenes.map((o) => (
                            <tr key={o.id}>
                                <td className="fw-semibold">{o.codigo}</td>
                                <td className="text-nowrap">{o.fechaIngreso}</td>
                                <td>
                                    {o.vehiculo ? `${o.vehiculo.patente} · ${o.vehiculo.marca} ${o.vehiculo.modelo}` : '—'}
                                </td>
                                <td>{servicios[o.servicioId] || '—'}</td>
                                <td>{o.diagnostico || <span className="text-muted">Sin diagnóstico</span>}</td>
                                <td className="text-end">{clp(o.total)}</td>
                                <td style={{ minWidth: 150 }}>
                                    <select
                                        className="form-select form-select-sm"
                                        value={o.estado}
                                        disabled={o.estado === 'Pagada'}
                                        onChange={(e) => cambiarEstado(o.id, e.target.value)}
                                    >
                                        {(ESTADOS_ORDEN.includes(o.estado) ? ESTADOS_ORDEN : [...ESTADOS_ORDEN, o.estado]).map((e) => (
                                            <option key={e}>{e}</option>
                                        ))}
                                    </select>
                                </td>
                                <td className="text-nowrap">
                                    <Link to={`/mecanico/orden/${o.id}`} className="btn btn-sm btn-outline-dark">
                                        Repuestos y cobro
                                    </Link>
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

export default function PanelMecanico() {
    const [pestana, setPestana] = useState('ordenes');
    const username = localStorage.getItem('username');

    return (
        <div className="container">
            <div className="mb-3">
                <h3 className="mb-0">Mi panel</h3>
                <small className="text-muted">Hola, {username}.</small>
            </div>

            <ul className="nav nav-tabs mb-3">
                <li className="nav-item">
                    <button
                        className={`nav-link ${pestana === 'ordenes' ? 'active' : ''}`}
                        onClick={() => setPestana('ordenes')}
                    >
                        Mis órdenes asignadas
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${pestana === 'solicitudes' ? 'active' : ''}`}
                        onClick={() => setPestana('solicitudes')}
                    >
                        Solicitudes de mecánico móvil
                    </button>
                </li>
            </ul>

            {pestana === 'ordenes' ? <MisOrdenes /> : <SolicitudesMovil />}
        </div>
    );
}