import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const desde = location.state?.from?.pathname;
    const registrado = location.state?.registrado;

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            const data = await apiFetch('/api/auth/login', {
                method: 'POST',
                body: JSON.stringify(form),
            });
            const rol = data.rol || 'CLIENTE';
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username || form.username);
            localStorage.setItem('rol', rol);
            const destino = rol === 'ADMIN' ? '/admin' : rol === 'MECANICO' ? '/mecanico' : '/';
            navigate(desde || destino, { replace: true });
        } catch (err) {
            setError(err.message || 'Credenciales inválidas');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: 420 }}>
            <div className="card shadow-sm p-4">
                <div className="text-center mb-3">
                    <span className="badge bg-warning text-dark mb-2">AUTOFIX</span>
                    <h4 className="mb-1">Acceso a Cuenta</h4>
                    <p className="text-muted small">Ingresa tu usuario y contraseña</p>
                </div>

                {registrado && (
                    <div className="alert alert-success py-2">Cuenta creada. Ya puedes iniciar sesión.</div>
                )}
                {error && <div className="alert alert-danger py-2">{error}</div>}

                <form onSubmit={submit}>
                    <div className="mb-3">
                        <label className="form-label">Usuario</label>
                        <input
                            className="form-control"
                            required
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Contraseña</label>
                        <input
                            className="form-control"
                            type="password"
                            required
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                    <button className="btn btn-dark w-100 fw-semibold" disabled={cargando}>
                        {cargando ? 'Verificando...' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="text-center mt-3 small">
                    <div className="mb-1">
                        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
                    </div>
                    <Link to="/" className="text-decoration-none">← Volver al inicio</Link>
                </div>
            </div>
        </div>
    );
}