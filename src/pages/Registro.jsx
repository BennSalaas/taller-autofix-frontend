import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import CampoForm from '../components/CampoForm';
import {
    validarCorreo,
    validarPassword,
    validarRun,
    validarTextoRequerido,
    validarUsuario,
} from '../utils/validaciones';

const vacio = {
    username: '', password: '', confirmar: '', nombre: '',
    apellidos: '', run: '', correo: '', telefono: '',
};

export default function Registro() {
    const navigate = useNavigate();
    const [form, setForm] = useState(vacio);
    const [errores, setErrores] = useState({});
    const [error, setError] = useState('');

    const validar = (campo, valor, actual = form) => {
        switch (campo) {
            case 'username': return validarUsuario(valor);
            case 'password': return validarPassword(valor);
            case 'confirmar': return valor === actual.password ? '' : 'Las contraseñas no coinciden';
            case 'nombre': return validarTextoRequerido(valor, 50, 'El nombre');
            case 'apellidos': return validarTextoRequerido(valor, 100, 'Los apellidos');
            case 'run': return validarRun(valor);
            case 'correo': return validarCorreo(valor);
            case 'telefono': return validarTextoRequerido(valor, 15, 'El teléfono');
            default: return '';
        }
    };

    const cambiar = (campo) => (e) => {
        const valor = e.target.value;
        const actual = { ...form, [campo]: valor };
        setForm(actual);
        setErrores((prev) => ({
            ...prev,
            [campo]: validar(campo, valor, actual),
            ...(campo === 'password' && actual.confirmar
                ? { confirmar: validar('confirmar', actual.confirmar, actual) }
                : {}),
        }));
    };

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        const nuevos = {};
        Object.keys(vacio).forEach((c) => { nuevos[c] = validar(c, form[c]); });
        setErrores(nuevos);
        if (Object.values(nuevos).some(Boolean)) return;

        const { confirmar, ...datos } = form;
        try {
            await apiFetch('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ ...datos, run: datos.run.toUpperCase() }),
            });
            navigate('/login');
        } catch (err) {
            setError(err.message);
        }
    };

    const campo = (id, label, extra = {}) => (
        <CampoForm
            id={id}
            label={label}
            value={form[id]}
            onChange={cambiar(id)}
            error={errores[id]}
            {...extra}
        />
    );

    return (
        <div className="container py-5" style={{ maxWidth: 520 }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="mb-3">Registro de usuario</h4>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={submit} noValidate>
                        {campo('nombre', 'Nombre', { type: 'text', autoComplete: 'given-name', maxLength: 50 })}
                        {campo('apellidos', 'Apellidos', { type: 'text', autoComplete: 'family-name', maxLength: 100 })}
                        {campo('run', 'RUN (sin puntos ni guion)', { type: 'text', placeholder: '19011022K', maxLength: 9 })}
                        {campo('correo', 'Correo', { type: 'text', autoComplete: 'email', maxLength: 100, placeholder: 'nombre@gmail.com' })}
                        {campo('telefono', 'Teléfono', { type: 'tel', autoComplete: 'tel', maxLength: 15 })}
                        {campo('username', 'Usuario', { type: 'text', autoComplete: 'username', maxLength: 30 })}
                        {campo('password', 'Contraseña (4 a 10 caracteres)', { type: 'password', autoComplete: 'new-password', maxLength: 10 })}
                        {campo('confirmar', 'Confirmar contraseña', { type: 'password', autoComplete: 'new-password', maxLength: 10 })}
                        <button type="submit" className="btn btn-primary w-100">Registrar</button>
                    </form>
                    <p className="small mt-3 mb-0">
                        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}