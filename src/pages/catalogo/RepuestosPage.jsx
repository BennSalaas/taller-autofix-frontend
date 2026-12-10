import { useEffect, useState } from 'react';
import { obtenerImagenRepuesto, FALLBACK_IMG } from '../../utils/imagenes';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../api/apiFetch';
import { useCart } from '../../context/CartContext';

const vacio = { codigo: '', nombre: '', marca: '', precio: '', stock: '', stockCritico: 5 };

export default function RepuestosPage() {
    const esAdmin = localStorage.getItem('rol') === 'ADMIN';
    const { agregarProducto, totalItems } = useCart();

    const [repuestos, setRepuestos] = useState([]);
    const [form, setForm] = useState(vacio);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [aviso, setAviso] = useState('');

    const cargar = () => apiFetch('/api/repuestos').then(setRepuestos).catch((e) => setError(e.message));
    useEffect(() => { cargar(); }, []);

    const limpiar = () => { setForm(vacio); setEditId(null); };

    const guardar = async (e) => {
        e.preventDefault();
        setError('');
        const body = {
            ...form,
            precio: Number(form.precio),
            stock: Number(form.stock),
            stockCritico: Number(form.stockCritico || 0),
        };
        try {
            await apiFetch(editId ? `/api/repuestos/${editId}` : '/api/repuestos', {
                method: editId ? 'PUT' : 'POST',
                body: JSON.stringify(body),
            });
            setAviso(editId ? 'Producto actualizado correctamente.' : 'Producto agregado al catálogo.');
            limpiar();
            cargar();
        } catch (err) {
            setError(err.message);
        }
    };

    const editar = (item) => {
        setEditId(item.id);
        setForm({
            codigo: item.codigo,
            nombre: item.nombre,
            marca: item.marca || '',
            precio: item.precio,
            stock: item.stock,
            stockCritico: item.stockCritico,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const eliminar = async (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar este producto del catálogo?')) return;
        setError('');
        try {
            await apiFetch(`/api/repuestos/${id}`, { method: 'DELETE' });
            if (id === editId) limpiar();
            setAviso('Producto eliminado del catálogo.');
            cargar();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleAgregarCarrito = (repuesto) => {
        setError('');
        const res = agregarProducto(repuesto, 1);
        if (!res.ok) {
            setError(res.mensaje);
            setAviso('');
        } else {
            setAviso(`"${repuesto.nombre}" añadido al carrito.`);
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h3 className="mb-0">Catálogo de Repuestos y Productos</h3>
                    <small className="text-muted">
                        {esAdmin
                            ? 'Modo Administrador: puedes crear, editar, eliminar productos y probar el carrito.'
                            : 'Selecciona los repuestos que necesitas y agrégalos a tu carrito.'}
                    </small>
                </div>
                <Link to="/carrito" className="btn btn-warning fw-semibold">
                    Ir al Carrito ({totalItems})
                </Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {aviso && <div className="alert alert-success">{aviso}</div>}

            {esAdmin && (
                <form className="card card-body bg-light mb-4 shadow-sm" onSubmit={guardar}>
                    <h5 className="mb-3">{editId ? 'Editar Producto' : 'Nuevo Producto (Panel Administrador)'}</h5>
                    <div className="row g-2">
                        <div className="col-md-2">
                            <label className="form-label">Código</label>
                            <input
                                className="form-control"
                                required
                                placeholder="REP-010"
                                value={form.codigo}
                                onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Nombre</label>
                            <input
                                className="form-control"
                                required
                                placeholder="Pastillas de freno"
                                value={form.nombre}
                                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Marca</label>
                            <input
                                className="form-control"
                                placeholder="Bosch"
                                value={form.marca}
                                onChange={(e) => setForm({ ...form, marca: e.target.value })}
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Precio ($)</label>
                            <input
                                className="form-control"
                                type="number"
                                min="0"
                                required
                                value={form.precio}
                                onChange={(e) => setForm({ ...form, precio: e.target.value })}
                            />
                        </div>
                        <div className="col-md-1">
                            <label className="form-label">Stock</label>
                            <input
                                className="form-control"
                                type="number"
                                min="0"
                                required
                                value={form.stock}
                                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Stock Crítico</label>
                            <input
                                className="form-control"
                                type="number"
                                min="0"
                                required
                                value={form.stockCritico}
                                onChange={(e) => setForm({ ...form, stockCritico: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="mt-3">
                        <button className="btn btn-primary me-2">
                            {editId ? 'Guardar Cambios' : 'Agregar Producto'}
                        </button>
                        {editId && (
                            <button type="button" className="btn btn-secondary" onClick={limpiar}>
                                Cancelar edición
                            </button>
                        )}
                    </div>
                </form>
            )}

            <div className="table-responsive">
                <table className="table table-hover align-middle border">
                    <thead className="table-dark">

                    <td>
                        <img
                            src={obtenerImagenRepuesto(r.nombre)}
                            alt={r.nombre}
                            width="56"
                            height="42"
                            className="rounded object-fit-cover border"
                            onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                        />
                    </td>

                    <tr>
                        <th>Código</th>
                        <th>Producto</th>
                        <th>Marca</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Carrito</th>
                        {esAdmin && <th>Administrar</th>}
                    </tr>
                    </thead>
                    <tbody>
                    {repuestos.length === 0 ? (
                        <tr>
                            <td colSpan={esAdmin ? 7 : 6} className="text-center text-muted py-4">
                                No hay productos registrados todavía.
                            </td>
                        </tr>
                    ) : (
                        repuestos.map((r) => (
                            <tr key={r.id}>
                                <td className="fw-semibold">{r.codigo}</td>
                                <td>{r.nombre}</td>
                                <td>{r.marca || '-'}</td>
                                <td className="fw-bold">${Number(r.precio).toLocaleString('es-CL')}</td>
                                <td>
                                        <span
                                            className={`badge ${
                                                r.stock === 0
                                                    ? 'bg-danger'
                                                    : r.stock <= r.stockCritico
                                                        ? 'bg-warning text-dark'
                                                        : 'bg-success'
                                            }`}
                                        >
                                            {r.stock} unid.
                                        </span>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary"
                                        disabled={r.stock <= 0}
                                        onClick={() => handleAgregarCarrito(r)}
                                    >
                                        {r.stock > 0 ? '+ Agregar' : 'Sin stock'}
                                    </button>
                                </td>
                                {esAdmin && (
                                    <td className="text-nowrap">
                                        <button
                                            className="btn btn-sm btn-warning me-1"
                                            onClick={() => editar(r)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => eliminar(r.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}