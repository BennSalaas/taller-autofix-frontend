import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import CampoForm from '../components/CampoForm';
import { validarPassword, validarUsuario } from '../utils/validaciones';

const DESTINO = { ADMIN: '/admin', MECANICO: '/mecanico' };
const validadores = { username: validarUsuario, password: validarPassword };

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [errores, setErrores] = useState({});
    const [error, setError] = useState('');

    const cambiar = (campo) => (e) => {
        const valor = e.target.value;
        setForm((prev) => ({ ...prev, [campo]: valor }));
        setErrores((prev) => ({ ...prev, [campo]: validadores[campo](valor) }));
    };

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        const nuevos = {
            username: validarUsuario(form.username),
            password: validarPassword(form.password),
        };
        setErrores(nuevos);
        if (Object.values(nuevos).some(Boolean)) return;

        try {
            const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(form) });
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            localStorage.setItem('rol', data.rol);
            navigate(DESTINO[data.rol] || '/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container py-5" style={{ maxWidth: 420 }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="mb-3">Acceso a Cuenta</h4>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={submit} noValidate>
                        <CampoForm
                            id="username"
                            label="Usuario"
                            type="text"
                            autoComplete="username"
                            maxLength={30}
                            value={form.username}
                            onChange={cambiar('username')}
                            error={errores.username}
                        />
                        <CampoForm
                            id="password"
                            label="Contraseña"
                            type="password"
                            autoComplete="current-password"
                            maxLength={10}
                            value={form.password}
                            onChange={cambiar('password')}
                            error={errores.password}
                        />
                        <button type="submit" className="btn btn-primary w-100">Iniciar sesión</button>
                    </form>
                    <p className="small mt-3 mb-0">
                        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}