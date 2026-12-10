import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';

const FORM_INICIAL = {
    username: '',
    password: '',
    nombre: '',
    apellidos: '',
    run: '',
    correo: '',
    telefono: '',
};

export default function Registro() {
    const [form, setForm] = useState(FORM_INICIAL);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            await apiFetch('/api/auth/register', {
                method: 'POST',
                body: JSON.stringify(form),
            });
            navigate('/login', { state: { registrado: true } });
        } catch (err) {
            setError(err.message || 'No se pudo crear la cuenta');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="container my-5" style={{ maxWidth: 560 }}>
            <div className="card shadow-sm p-4">
                <div className="text-center mb-3">
                    <span className="badge bg-warning text-dark mb-2">AUTOFIX</span>
                    <h4 className="mb-1">Crear cuenta</h4>
                    <p className="text-muted small">Necesaria para solicitar el mecánico móvil</p>
                </div>

                {error && <div className="alert alert-danger py-2">{error}</div>}

                <form onSubmit={submit} className="row g-3">
                    <div className="col-sm-6">
                        <label className="form-label">Nombre</label>
                        <input className="form-control" required value={form.nombre} onChange={cambiar('nombre')} />
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label">Apellidos</label>
                        <input className="form-control" required value={form.apellidos} onChange={cambiar('apellidos')} />
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label">RUN</label>
                        <input className="form-control" required value={form.run} onChange={cambiar('run')} />
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label">Teléfono</label>
                        <input className="form-control" type="tel" required value={form.telefono} onChange={cambiar('telefono')} />
                    </div>
                    <div className="col-12">
                        <label className="form-label">Correo</label>
                        <input className="form-control" type="email" required value={form.correo} onChange={cambiar('correo')} />
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label">Usuario</label>
                        <input className="form-control" required value={form.username} onChange={cambiar('username')} />
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label">Contraseña</label>
                        <input className="form-control" type="password" minLength={6} required value={form.password} onChange={cambiar('password')} />
                    </div>
                    <div className="col-12">
                        <button className="btn btn-dark w-100 fw-semibold" disabled={cargando}>
                            {cargando ? 'Creando cuenta...' : 'Registrarme'}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-3 small">
                    <div className="mb-1">
                        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                    </div>
                    <Link to="/" className="text-decoration-none">← Volver al inicio</Link>
                </div>
            </div>
        </div>
    );
}