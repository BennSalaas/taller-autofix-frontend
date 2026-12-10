import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import { clp } from '../../utils/formato';

const VACIO = { repuestoId: '', nombre: '', cantidad: 1, precioUnitario: '' };

export default function OrdenMecanicoPage() {
    const { id } = useParams();
    const [orden, setOrden] = useState(null);
    const [catalogo, setCatalogo] = useState([]);
    const [form, setForm] = useState(VACIO);
    const [manoObra, setManoObra] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        apiFetch(`/api/mecanico/ordenes/${id}`)
            .then((o) => { setOrden(o); setManoObra(o.manoObra); })
            .catch((e) => setError(e.message));
        apiFetch('/api/mecanico/repuestos').then(setCatalogo).catch(() => {});
    }, [id]);

    const aplicar = async (promesa) => {
        setError('');
        try {
            const o = await promesa;
            setOrden(o);
            setManoObra(o.manoObra);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        }
    };

    const elegir = (e) => {
        const r = catalogo.find((c) => String(c.id) === e.target.value);
        setForm(r
            ? { ...form, repuestoId: r.id, nombre: r.nombre, precioUnitario: r.precio }
            : { ...form, repuestoId: '' });
    };

    const agregar = async (e) => {
        e.preventDefault();
        const ok = await aplicar(apiFetch(`/api/mecanico/ordenes/${id}/repuestos`, {
            method: 'POST',
            body: JSON.stringify({
                repuestoId: form.repuestoId || null,
                nombre: form.nombre,
                cantidad: Number(form.cantidad),
                precioUnitario: Number(form.precioUnitario),
            }),
        }));
        if (ok) setForm(VACIO);
    };

    const quitar = (detalleId) =>
        aplicar(apiFetch(`/api/mecanico/ordenes/${id}/repuestos/${detalleId}`, { method: 'DELETE' }));

    const guardarManoObra = (e) => {
        e.preventDefault();
        aplicar(apiFetch(`/api/mecanico/ordenes/${id}/mano-obra`, {
            method: 'PUT',
            body: JSON.stringify({ monto: Number(manoObra) }),
        }));
    };

    const marcarLista = () =>
        apiFetch(`/api/ordenes/${id}/estado`, { method: 'PATCH', body: JSON.stringify({ estado: 'Listo' }) })
            .then((o) => setOrden((prev) => ({ ...prev, estado: o.estado })))
            .catch((err) => setError(err.message));

    if (!orden) {
        return (
            <div className="container">
                {error ? <div className="alert alert-danger">{error}</div> : <p className="text-muted">Cargando...</p>}
                <Link to="/mecanico" className="btn btn-outline-dark">Volver</Link>
            </div>
        );
    }

    const bloqueada = orden.estado === 'Pagada';

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <h3 className="mb-0">Orden {orden.codigo}</h3>
                    <small className="text-muted">{orden.vehiculo} · {orden.servicio || 'Sin servicio'}</small>
                </div>
                <div className="text-end">
                    <span className="badge bg-dark mb-2">{orden.estado}</span>
                    <div><Link to="/mecanico" className="btn btn-outline-dark btn-sm">Volver</Link></div>
                </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {bloqueada && <div className="alert alert-success">Esta orden ya fue pagada y no se puede modificar.</div>}

            <div className="row g-4">
                <div className="col-lg-7">
                    <div className="card af-card shadow-sm p-3">
                        <h5 className="fw-bold">Repuestos utilizados</h5>
                        <div className="table-responsive">
                            <table className="table table-sm align-middle">
                                <thead>
                                <tr>
                                    <th>Repuesto</th>
                                    <th className="text-center">Cant.</th>
                                    <th className="text-end">Precio</th>
                                    <th className="text-end">Subtotal</th>
                                    <th></th>
                                </tr>
                                </thead>
                                <tbody>
                                {orden.repuestos.length === 0 ? (
                                    <tr><td colSpan={5} className="text-muted">Aún no agregas repuestos.</td></tr>
                                ) : (
                                    orden.repuestos.map((r) => (
                                        <tr key={r.id}>
                                            <td>{r.nombre}</td>
                                            <td className="text-center">{r.cantidad}</td>
                                            <td className="text-end">{clp(r.precioUnitario)}</td>
                                            <td className="text-end">{clp(r.subtotal)}</td>
                                            <td className="text-end">
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    disabled={bloqueada}
                                                    onClick={() => quitar(r.id)}
                                                >
                                                    Quitar
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                                </tbody>
                            </table>
                        </div>

                        <form onSubmit={agregar} className="row g-2 border-top pt-3">
                            <div className="col-12">
                                <select className="form-select" value={form.repuestoId} onChange={elegir} disabled={bloqueada}>
                                    <option value="">Otro repuesto (escribir)</option>
                                    {catalogo.map((c) => (
                                        <option key={c.id} value={c.id}>{c.nombre} · {clp(c.precio)}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-5">
                                <input
                                    className="form-control"
                                    placeholder="Nombre"
                                    required
                                    disabled={bloqueada}
                                    value={form.nombre}
                                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                                />
                            </div>
                            <div className="col-4 col-md-2">
                                <input
                                    className="form-control"
                                    type="number"
                                    min="1"
                                    required
                                    disabled={bloqueada}
                                    value={form.cantidad}
                                    onChange={(e) => setForm({ ...form, cantidad: e.target.value })}
                                />
                            </div>
                            <div className="col-8 col-md-3">
                                <input
                                    className="form-control"
                                    type="number"
                                    min="0"
                                    placeholder="Precio"
                                    required
                                    disabled={bloqueada}
                                    value={form.precioUnitario}
                                    onChange={(e) => setForm({ ...form, precioUnitario: e.target.value })}
                                />
                            </div>
                            <div className="col-md-2">
                                <button className="btn btn-autofix fw-bold w-100" disabled={bloqueada}>Agregar</button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="card af-card shadow-sm p-3">
                        <h5 className="fw-bold">Cobro</h5>
                        <form onSubmit={guardarManoObra} className="d-flex gap-2 mb-3">
                            <input
                                className="form-control"
                                type="number"
                                min="0"
                                required
                                disabled={bloqueada}
                                value={manoObra}
                                onChange={(e) => setManoObra(e.target.value)}
                            />
                            <button className="btn btn-dark" disabled={bloqueada}>Guardar mano de obra</button>
                        </form>
                        <div className="d-flex justify-content-between"><span>Repuestos</span><span>{clp(orden.totalRepuestos)}</span></div>
                        <div className="d-flex justify-content-between"><span>Mano de obra</span><span>{clp(orden.manoObra)}</span></div>
                        <div className="d-flex justify-content-between fw-bold fs-5 border-top mt-2 pt-2">
                            <span>Total</span><span>{clp(orden.total)}</span>
                        </div>
                        {!bloqueada && orden.estado !== 'Listo' && orden.estado !== 'Entregado' && (
                            <button className="btn btn-success mt-3" onClick={marcarLista}>
                                Marcar como lista para pago
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}