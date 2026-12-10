import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { clp } from '../utils/formato';

const FORM_INICIAL = {
    servicioId: '',
    patenteVehiculo: '',
    direccion: '',
    descripcion: '',
};

export default function MecanicoMovilPage() {
    const [servicios, setServicios] = useState([]);
    const [form, setForm] = useState(FORM_INICIAL);
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [enviado, setEnviado] = useState(false);

    useEffect(() => {
        apiFetch('/api/servicios').then(setServicios).catch(() => {});
    }, []);

    const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setEnviando(true);
        try {
            await apiFetch('/api/solicitudes-movil', {
                method: 'POST',
                body: JSON.stringify({
                    ...form,
                    servicioId: form.servicioId ? Number(form.servicioId) : null,
                }),
            });
            setEnviado(true);
            setForm(FORM_INICIAL);
        } catch (err) {
            setError(err.message || 'No se pudo enviar la solicitud');
        } finally {
            setEnviando(false);
        }
    };

    if (enviado) {
        return (
            <div className="container" style={{ maxWidth: 560 }}>
                <div className="card border-success shadow-sm p-4 text-center">
                    <h5 className="text-success">Solicitud enviada</h5>
                    <p className="text-muted">Un mecánico se pondrá en contacto contigo a la brevedad.</p>
                    <div className="d-flex gap-2 justify-content-center">
                        <button className="btn btn-dark" onClick={() => setEnviado(false)}>
                            Nueva solicitud
                        </button>
                        <Link to="/" className="btn btn-outline-dark">Volver al inicio</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="row g-4 justify-content-center">
                <div className="col-lg-7">
                    <div className="card af-card shadow-sm p-4">
                        <h4 className="mb-1">
                            <i className="bi bi-tools me-2"></i>Solicitar mecánico móvil
                        </h4>
                        <p className="text-muted small mb-3">Indícanos dónde estás y qué necesitas.</p>

                        {error && <div className="alert alert-danger py-2">{error}</div>}

                        <form onSubmit={submit} className="row g-3">
                            <div className="col-12">
                                <label className="form-label">Servicio</label>
                                <select className="form-select" value={form.servicioId} onChange={cambiar('servicioId')}>
                                    <option value="">Otro / No sé</option>
                                    {servicios.map((s) => (
                                        <option key={s.id} value={s.id}>{s.nombre}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label">Patente del vehículo</label>
                                <input
                                    className="form-control text-uppercase"
                                    required
                                    value={form.patenteVehiculo}
                                    onChange={cambiar('patenteVehiculo')}
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Dirección donde se encuentra</label>
                                <input className="form-control" required value={form.direccion} onChange={cambiar('direccion')} />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Describe el problema</label>
                                <textarea
                                    className="form-control"
                                    rows={3}
                                    required
                                    value={form.descripcion}
                                    onChange={cambiar('descripcion')}
                                />
                            </div>
                            <div className="col-12">
                                <button className="btn btn-autofix w-100 fw-bold" disabled={enviando}>
                                    {enviando ? 'Enviando...' : 'Enviar solicitud'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="card af-card shadow-sm p-4">
                        <h5 className="fw-bold mb-3">Servicios que podemos hacer</h5>
                        {servicios.length === 0 ? (
                            <p className="text-muted small mb-0">Sin servicios publicados.</p>
                        ) : (
                            <ul className="list-group list-group-flush">
                                {servicios.map((s) => (
                                    <li key={s.id} className="list-group-item px-0">
                                        <div className="d-flex justify-content-between">
                                            <span className="fw-semibold">{s.nombre}</span>
                                            <span className="text-nowrap ms-2">{clp(s.precioManoObra)}</span>
                                        </div>
                                        <small className="text-muted">{s.descripcion}</small>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}