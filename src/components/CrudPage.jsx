import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiFetch';

export default function CrudPage({ titulo, endpoint, campos }) {
    const vacio = Object.fromEntries(campos.map((c) => [c.name, c.type === 'checkbox' ? true : '']));
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(vacio);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');

    const cargar = () => apiFetch(endpoint).then(setItems).catch((e) => setError(e.message));
    useEffect(() => { cargar(); }, [endpoint]);

    const limpiar = () => { setForm(vacio); setEditId(null); };

    const guardar = async (e) => {
        e.preventDefault();
        setError('');
        const body = { ...form };
        campos.filter((c) => c.type === 'number').forEach((c) => { body[c.name] = Number(body[c.name]); });
        try {
            await apiFetch(editId ? `${endpoint}/${editId}` : endpoint, {
                method: editId ? 'PUT' : 'POST',
                body: JSON.stringify(body),
            });
            limpiar();
            cargar();
        } catch (err) { setError(err.message); }
    };

    const editar = (item) => {
        setEditId(item.id);
        setForm(Object.fromEntries(campos.map((c) => [c.name, item[c.name] ?? ''])));
    };

    const eliminar = async (id) => {
        if (!window.confirm('¿Eliminar este registro?')) return;
        setError('');
        try {
            await apiFetch(`${endpoint}/${id}`, { method: 'DELETE' });
            if (id === editId) limpiar();
            cargar();
        } catch (err) { setError(err.message); }
    };

    return (
        <>
            <h3 className="mb-3">{titulo}</h3>
            {error && <div className="alert alert-danger">{error}</div>}

            <form className="row g-2 mb-4 bg-white border rounded p-3" onSubmit={guardar}>
                {campos.map((c) => (
                    <div className="col-md-4" key={c.name}>
                        <label className="form-label d-block">{c.label}</label>
                        {c.type === 'checkbox' ? (
                            <input type="checkbox" className="form-check-input" checked={!!form[c.name]}
                                   onChange={(e) => setForm({ ...form, [c.name]: e.target.checked })} />
                        ) : (
                            <input className="form-control" type={c.type || 'text'} required={!c.opcional}
                                   min={c.type === 'number' ? 0 : undefined} step={c.step}
                                   value={form[c.name]}
                                   onChange={(e) => setForm({ ...form, [c.name]: e.target.value })} />
                        )}
                    </div>
                ))}
                <div className="col-12">
                    <button className="btn btn-autofix fw-semibold me-2">{editId ? 'Actualizar' : 'Crear'}</button>
                    {editId && <button type="button" className="btn btn-secondary" onClick={limpiar}>Cancelar</button>}
                </div>
            </form>

            <div className="table-responsive">
                <table className="table table-striped align-middle border bg-white">
                    <thead className="table-dark">
                    <tr>{campos.map((c) => <th key={c.name}>{c.label}</th>)}<th>Acciones</th></tr>
                    </thead>
                    <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            {campos.map((c) => (
                                <td key={c.name}>{c.type === 'checkbox' ? (item[c.name] ? 'Sí' : 'No') : item[c.name]}</td>
                            ))}
                            <td className="text-nowrap">
                                <button className="btn btn-sm btn-warning me-1" onClick={() => editar(item)}>Editar</button>
                                <button className="btn btn-sm btn-danger" onClick={() => eliminar(item.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}