import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            const data = await apiFetch('/api/auth/login', {
                method: 'POST',
                body: JSON.stringify(form),
            });
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            localStorage.setItem('rol', data.rol);
            navigate(data.rol === 'ADMIN' ? '/repuestos' : '/');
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
                    <p className="text-muted small">Ingresa tu usuario y contraseña registrados</p>
                </div>

                {error && <div className="alert alert-danger py-2">{error}</div>}

                <form onSubmit={submit}>
                    <div className="mb-3">
                        <label className="form-label">Usuario</label>
                        <input
                            className="form-control"
                            placeholder="Ej: admin o cliente"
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
                            placeholder="••••••••"
                            required
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                    <button className="btn btn-dark w-100 fw-semibold" disabled={cargando}>
                        {cargando ? 'Verificando...' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="text-center mt-3">
                    <Link to="/" className="text-decoration-none small">
                        ← Volver a la tienda principal
                    </Link>
                </div>
            </div>
        </div>
    );
}