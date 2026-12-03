import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";

const FORM_INICIAL = {
    patente: "",
    marca: "",
    modelo: "",
    anio: 2022,
    kilometraje: 0,
    clienteId: "",
};

export default function VehiculosPage() {
    const [vehiculos, setVehiculos] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [form, setForm] = useState(FORM_INICIAL);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [dataVehiculos, dataClientes] = await Promise.all([
                apiFetch("/vehiculos"),
                apiFetch("/clientes"),
            ]);
            setVehiculos(dataVehiculos);
            setClientes(dataClientes);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        const payload = {
            patente: form.patente.toUpperCase(),
            marca: form.marca,
            modelo: form.modelo,
            anio: Number(form.anio),
            kilometraje: Number(form.kilometraje),
            cliente: { id: Number(form.clienteId) },
        };

        try {
            if (editId) {
                await apiFetch(`/vehiculos/${editId}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/vehiculos", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });
            }
            setForm(FORM_INICIAL);
            setEditId(null);
            cargarDatos();
        } catch (err) {
            setError(err.message);
        }
    };

    const iniciarEdicion = (v) => {
        setEditId(v.id);
        setForm({
            patente: v.patente,
            marca: v.marca,
            modelo: v.modelo,
            anio: v.anio || 2022,
            kilometraje: v.kilometraje || 0,
            clienteId: v.cliente?.id || "",
        });
    };

    const cancelarEdicion = () => {
        setEditId(null);
        setForm(FORM_INICIAL);
        setError("");
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar este vehículo?")) return;
        setError("");
        try {
            await apiFetch(`/vehiculos/${id}`, { method: "DELETE" });
            cargarDatos();
        } catch (err) {
            setError("No se puede eliminar: verifica que no tenga órdenes de trabajo asociadas.");
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-3">
                <i className="bi bi-car-front-fill text-success me-2"></i>Gestión de Vehículos
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-success text-white fw-semibold">
                    {editId ? `Editando Vehículo #${editId}` : "Registrar Nuevo Vehículo"}
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-2">
                            <label className="form-label">Patente</label>
                            <input
                                type="text"
                                className="form-control text-uppercase"
                                placeholder="ABCD-12"
                                value={form.patente}
                                onChange={(e) => setForm({ ...form, patente: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Marca</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.marca}
                                onChange={(e) => setForm({ ...form, marca: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Modelo</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.modelo}
                                onChange={(e) => setForm({ ...form, modelo: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-1">
                            <label className="form-label">Año</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.anio}
                                onChange={(e) => setForm({ ...form, anio: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Kilometraje</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.kilometraje}
                                onChange={(e) => setForm({ ...form, kilometraje: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Propietario (Cliente)</label>
                            <select
                                className="form-select"
                                value={form.clienteId}
                                onChange={(e) => setForm({ ...form, clienteId: e.target.value })}
                                required
                            >
                                <option value="">Seleccione un cliente...</option>
                                {clientes.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.nombre} {c.apellidos} ({c.run})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-success">
                                <i className="bi bi-save me-1"></i>
                                {editId ? "Guardar Cambios" : "Registrar Vehículo"}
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
                            <th>Patente</th>
                            <th>Vehículo</th>
                            <th>Año</th>
                            <th>Kilometraje</th>
                            <th>Dueño</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cargando ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4">Cargando vehículos...</td>
                            </tr>
                        ) : vehiculos.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4 text-muted">No hay vehículos registrados.</td>
                            </tr>
                        ) : (
                            vehiculos.map((v) => (
                                <tr key={v.id}>
                                    <td>{v.id}</td>
                                    <td><span className="badge bg-dark">{v.patente}</span></td>
                                    <td className="fw-semibold">{v.marca} {v.modelo}</td>
                                    <td>{v.anio}</td>
                                    <td>{Number(v.kilometraje || 0).toLocaleString("es-CL")} km</td>
                                    <td>{v.cliente ? `${v.cliente.nombre} ${v.cliente.apellidos}` : "-"}</td>
                                    <td className="text-end">
                                        <button
                                            className="btn btn-sm btn-outline-warning me-2"
                                            onClick={() => iniciarEdicion(v)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => eliminar(v.id)}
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