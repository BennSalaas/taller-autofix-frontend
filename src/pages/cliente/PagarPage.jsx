import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import DetalleCobro from '../../components/DetalleCobro';
import { clp } from '../../utils/formato';

export default function PagarPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [orden, setOrden] = useState(null);
    const [form, setForm] = useState({ titular: '', numeroTarjeta: '', vencimiento: '', cvv: '' });
    const [errores, setErrores] = useState({});
    const [error, setError] = useState('');
    const [pagando, setPagando] = useState(false);

    useEffect(() => {
        apiFetch('/api/cliente/ordenes')
            .then((lista) => setOrden(lista.find((o) => String(o.id) === id) || null))
            .catch((e) => setError(e.message));
    }, [id]);

    const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

    const validar = () => {
        const e = {};
        if (!form.titular.trim()) e.titular = 'Ingresa el nombre del titular';
        if (!/^\d{13,19}$/.test(form.numeroTarjeta.replace(/\s/g, ''))) e.numeroTarjeta = 'Número inválido (13 a 19 dígitos)';
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.vencimiento)) e.vencimiento = 'Formato MM/AA';
        if (!/^\d{3,4}$/.test(form.cvv)) e.cvv = 'CVV inválido';
        setErrores(e);
        return Object.keys(e).length === 0;
    };

    const pagar = async (e) => {
        e.preventDefault();
        if (!validar()) return;
        setPagando(true);
        try {
            await apiFetch(`/api/cliente/ordenes/${id}/pagar`, {
                method: 'POST',
                body: JSON.stringify({ numeroTarjeta: form.numeroTarjeta }),
            });
            navigate(`/cliente/pago-exitoso/${id}`, { replace: true });
        } catch (err) {
            navigate(`/cliente/pago-fallido/${id}`, { replace: true, state: { mensaje: err.message } });
        } finally {
            setPagando(false);
        }
    };

    const campo = (nombre, etiqueta, extra = {}) => (
        <div className={extra.col || 'col-12'}>
            <label className="form-label">{etiqueta}</label>
            <input
                className={`form-control ${errores[nombre] ? 'is-invalid' : ''}`}
                value={form[nombre]}
                onChange={cambiar(nombre)}
                placeholder={extra.placeholder}
                maxLength={extra.maxLength}
                inputMode={extra.inputMode}
            />
            {errores[nombre] && <div className="invalid-feedback">{errores[nombre]}</div>}
        </div>
    );

    if (error) return <div className="container"><div className="alert alert-danger">{error}</div></div>;
    if (!orden) return <div className="container"><p className="text-muted">Cargando...</p></div>;

    return (
        <div className="container" style={{ maxWidth: 640 }}>
            <div className="card af-card shadow-sm p-4">
                <h4 className="mb-1">Pagar orden {orden.codigo}</h4>
                <p className="text-muted small">{orden.vehiculo}</p>
                <DetalleCobro orden={orden} />

                <form onSubmit={pagar} className="row g-3 mt-2" noValidate>
                    {campo('titular', 'Nombre del titular')}
                    {campo('numeroTarjeta', 'Número de tarjeta', { placeholder: '1234 5678 9012 3456', inputMode: 'numeric', maxLength: 23 })}
                    {campo('vencimiento', 'Vencimiento', { col: 'col-6', placeholder: 'MM/AA', maxLength: 5 })}
                    {campo('cvv', 'CVV', { col: 'col-6', inputMode: 'numeric', maxLength: 4 })}
                    <div className="col-12 d-flex gap-2">
                        <button className="btn btn-autofix fw-bold flex-grow-1" disabled={pagando}>
                            {pagando ? 'Procesando...' : `Pagar ${clp(orden.total)}`}
                        </button>
                        <Link to="/cliente/ordenes" className="btn btn-outline-dark">Cancelar</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}