import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import DetalleCobro from '../../components/DetalleCobro';
import { clp } from '../../utils/formato';

const COLOR = {
    Pendiente: 'warning text-dark',
    'En Proceso': 'info text-dark',
    Listo: 'primary',
    Entregado: 'secondary',
    Pagada: 'success',
};

export default function MisOrdenesPage() {
    const [ordenes, setOrdenes] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/cliente/ordenes')
            .then(setOrdenes)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    return (
        <div className="container">
            <h3 className="mb-3">Mis órdenes</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            {cargando && <p className="text-muted">Cargando...</p>}
            {!cargando && !error && ordenes.length === 0 && (
                <p className="text-muted">Aún no tienes órdenes de trabajo.</p>
            )}

            <div className="row g-4">
                {ordenes.map((o) => (
                    <div className="col-lg-6" key={o.id}>
                        <div className="card af-card shadow-sm h-100">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <div>
                                        <h5 className="fw-bold mb-0">{o.codigo}</h5>
                                        <small className="text-muted">{o.vehiculo} · {o.fechaIngreso}</small>
                                    </div>
                                    <span className={`badge bg-${COLOR[o.estado] || 'secondary'}`}>{o.estado}</span>
                                </div>
                                {o.diagnostico && <p className="small mb-2">{o.diagnostico}</p>}
                                <DetalleCobro orden={o} />
                                <div className="mt-auto pt-3">
                                    {o.estado === 'Pagada' ? (
                                        <Link to={`/cliente/pago-exitoso/${o.id}`} className="btn btn-outline-dark w-100">
                                            Ver boleta
                                        </Link>
                                    ) : o.estado === 'Listo' || o.estado === 'Entregado' ? (
                                        <Link to={`/cliente/pagar/${o.id}`} className="btn btn-autofix fw-bold w-100">
                                            Pagar {clp(o.total)}
                                        </Link>
                                    ) : (
                                        <small className="text-muted">Podrás pagar cuando tu vehículo esté listo.</small>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}