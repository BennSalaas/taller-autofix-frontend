import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiFetch';

export default function RepuestosUsadosPage() {
    const [filas, setFilas] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        apiFetch('/api/repuestos-usados')
            .then(setFilas)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    const esCliente = localStorage.getItem('rol') === 'CLIENTE';
    const total = filas.reduce((acc, f) => acc + f.subtotal, 0);

    return (
        <div className="container">
            <div className="mb-3">
                <h3 className="mb-0">
                    {esCliente ? 'Repuestos usados en mis reparaciones' : 'Repuestos usados en reparaciones'}
                </h3>
                <small className="text-muted">Detalle de los repuestos instalados en cada orden de trabajo.</small>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="table-responsive">
                <table className="table table-striped align-middle border">
                    <thead className="table-dark">
                    <tr>
                        <th>Orden</th>
                        <th>Repuesto</th>
                        <th className="text-center">Cantidad</th>
                        <th className="text-end">Precio unitario</th>
                        <th className="text-end">Subtotal</th>
                    </tr>
                    </thead>
                    <tbody>
                    {cargando ? (
                        <tr>
                            <td colSpan={5} className="text-center text-muted py-4">Cargando...</td>
                        </tr>
                    ) : filas.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="text-center text-muted py-4">
                                Aún no hay repuestos registrados en reparaciones.
                            </td>
                        </tr>
                    ) : (
                        filas.map((f, i) => (
                            <tr key={i}>
                                <td className="fw-semibold">{f.codigoOrden}</td>
                                <td>{f.repuesto}</td>
                                <td className="text-center">{f.cantidad}</td>
                                <td className="text-end">${Number(f.precioUnitario).toLocaleString('es-CL')}</td>
                                <td className="text-end fw-bold">${Number(f.subtotal).toLocaleString('es-CL')}</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                    {filas.length > 0 && (
                        <tfoot>
                        <tr>
                            <td colSpan={4} className="text-end fw-bold">Total</td>
                            <td className="text-end fw-bold">${total.toLocaleString('es-CL')}</td>
                        </tr>
                        </tfoot>
                    )}
                </table>
            </div>
        </div>
    );
}