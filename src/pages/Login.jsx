import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(form) });
            localStorage.setItem('token', data.token);
            navigate('/sucursales');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: 400 }}>
            <h3 className="mb-3">Iniciar sesión</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={submit}>
                <input className="form-control mb-2" placeholder="Usuario" required
                       value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
                <input className="form-control mb-3" type="password" placeholder="Contraseña" required
                       value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <button className="btn btn-primary w-100">Entrar</button>
            </form>
        </div>
    );
}