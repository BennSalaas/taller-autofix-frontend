import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";

const FORM_INICIAL = {
    run: "",
    nombre: "",
    apellidos: "",
    correo: "",
    telefono: "",
};

export default function ClientesPage() {
    const [clientes, setClientes] = useState([]);
    const [form, setForm] = useState(FORM_INICIAL);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);

    const cargarClientes = async () => {
        try {
            setCargando(true);
            const data = await apiFetch("/clientes");
            setClientes(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (editId) {
                await apiFetch(`/clientes/${editId}`, {
                    method: "PUT",
                    body: JSON.stringify(form),
                });
            } else {
                await apiFetch("/clientes", {
                    method: "POST",
                    body: JSON.stringify(form),
                });
            }
            setForm(FORM_INICIAL);
            setEditId(null);
            cargarClientes();
        } catch (err) {
            setError(err.message);
        }
    };

    const iniciarEdicion = (cliente) => {
        setEditId(cliente.id);
        setForm({
            run: cliente.run,
            nombre: cliente.nombre,
            apellidos: cliente.apellidos,
            correo: cliente.correo,
            telefono: cliente.telefono,
        });
    };

    const cancelarEdicion = () => {
        setEditId(null);
        setForm(FORM_INICIAL);
        setError("");
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar este cliente?")) return;
        setError("");
        try {
            await apiFetch(`/clientes/${id}`, { method: "DELETE" });
            cargarClientes();
        } catch (err) {
            setError("No se puede eliminar: verifica que no tenga vehículos asociados.");
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-3">
                <i className="bi bi-people-fill text-primary me-2"></i>Gestión de Clientes
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white fw-semibold">
                    {editId ? `Editando Cliente #${editId}` : "Registrar Nuevo Cliente"}
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-2">
                            <label className="form-label">RUN</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="12.345.678-9"
                                value={form.run}
                                onChange={(e) => setForm({ ...form, run: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Nombre</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.nombre}
                                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Apellidos</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.apellidos}
                                onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Correo</label>
                            <input
                                type="email"
                                className="form-control"
                                value={form.correo}
                                onChange={(e) => setForm({ ...form, correo: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Teléfono</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.telefono}
                                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-primary">
                                <i className="bi bi-save me-1"></i>
                                {editId ? "Guardar Cambios" : "Crear Cliente"}
                            </button>
                            {editId && (
                                <button type="button" className="btn btn-secondary" onClick={cancelarEdicion}>
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            <div className="card shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>RUN</th>
                            <th>Nombre Completo</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cargando ? (
                            <tr>
                                <td colSpan="6" className="text-center py-4">Cargando clientes...</td>
                            </tr>
                        ) : clientes.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center py-4 text-muted">No hay clientes registrados.</td>
                            </tr>
                        ) : (
                            clientes.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.id}</td>
                                    <td><span className="badge bg-secondary">{c.run}</span></td>
                                    <td className="fw-semibold">{c.nombre} {c.apellidos}</td>
                                    <td>{c.correo}</td>
                                    <td>{c.telefono}</td>
                                    <td className="text-end">
                                        <button
                                            className="btn btn-sm btn-outline-warning me-2"
                                            onClick={() => iniciarEdicion(c)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => eliminar(c.id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}