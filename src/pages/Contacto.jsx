import { useState } from 'react';
import CampoForm from '../components/CampoForm';
import { validarCorreo, validarTextoRequerido } from '../utils/validaciones';

const validar = (campo, valor) => {
    if (campo === 'nombre') return validarTextoRequerido(valor, 100, 'El nombre');
    if (campo === 'correo') return validarCorreo(valor);
    return validarTextoRequerido(valor, 500, 'El comentario');
};

export default function Contacto() {
    const [form, setForm] = useState({ nombre: '', correo: '', mensaje: '' });
    const [errores, setErrores] = useState({});
    const [enviado, setEnviado] = useState(false);

    const cambiar = (campo) => (e) => {
        const valor = e.target.value;
        setEnviado(false);
        setForm((prev) => ({ ...prev, [campo]: valor }));
        setErrores((prev) => ({ ...prev, [campo]: validar(campo, valor) }));
    };

    const submit = (e) => {
        e.preventDefault();
        const nuevos = {
            nombre: validar('nombre', form.nombre),
            correo: validar('correo', form.correo),
            mensaje: validar('mensaje', form.mensaje),
        };
        setErrores(nuevos);
        if (Object.values(nuevos).some(Boolean)) return;
        const guardados = JSON.parse(localStorage.getItem('mensajes_contacto') || '[]');
        localStorage.setItem('mensajes_contacto', JSON.stringify([...guardados, { ...form, fecha: new Date().toISOString() }]));
        setForm({ nombre: '', correo: '', mensaje: '' });
        setErrores({});
        setEnviado(true);
    };

    return (
        <div className="container py-5" style={{ maxWidth: 560 }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="mb-3">Formulario de contacto</h4>
                    {enviado && <div className="alert alert-success">Mensaje enviado correctamente.</div>}
                    <form onSubmit={submit} noValidate>
                        <CampoForm id="nombre" label="Nombre completo" type="text" autoComplete="name" maxLength={100}
                                   value={form.nombre} onChange={cambiar('nombre')} error={errores.nombre} />
                        <CampoForm id="correo" label="Correo" type="text" autoComplete="email" maxLength={100}
                                   value={form.correo} onChange={cambiar('correo')} error={errores.correo} />
                        <CampoForm id="mensaje" as="textarea" label="Comentario" rows={5} maxLength={500}
                                   value={form.mensaje} onChange={cambiar('mensaje')} error={errores.mensaje} />
                        <div className="small text-muted mb-2">{form.mensaje.length}/500</div>
                        <button type="submit" className="btn btn-primary w-100">Enviar mensaje</button>
                    </form>
                </div>
            </div>
        </div>
    );
}