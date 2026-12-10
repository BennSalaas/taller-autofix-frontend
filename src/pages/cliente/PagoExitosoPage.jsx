import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import DetalleCobro from '../../components/DetalleCobro';

export default function PagoExitosoPage() {
    const { id } = useParams();
    const [orden, setOrden] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        apiFetch('/api/cliente/ordenes')
            .then((lista) => setOrden(lista.find((o) => String(o.id) === id) || null))
            .catch((e) => setError(e.message));
    }, [id]);

    if (error) return <div className="container"><div className="alert alert-danger">{error}</div></div>;
    if (!orden) return <div className="container"><p className="text-muted">Cargando...</p></div>;
    if (orden.estado !== 'Pagada') {
        return (
            <div className="container">
                <div className="alert alert-warning">Esta orden aún no está pagada.</div>
                <Link to="/cliente/ordenes" className="btn btn-outline-dark">Mis órdenes</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: 640 }}>
            <div className="card af-card shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-start mb-1">
                    <h4 className="text-success mb-0">
                        <i className="bi bi-check-circle me-2"></i>Pago realizado
                    </h4>
                    <small className="text-muted">Orden {orden.codigo}</small>
                </div>
                <p className="text-muted small">{orden.vehiculo} · {orden.fechaIngreso}</p>
                <DetalleCobro orden={orden} />
                <div className="d-flex gap-2 mt-3 d-print-none">
                    <button className="btn btn-dark" onClick={() => window.print()}>Imprimir boleta</button>
                    <Link to="/cliente/ordenes" className="btn btn-outline-dark">Mis órdenes</Link>
                </div>
            </div>
        </div>
    );
}