import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";

const FORM_INICIAL = {
    codigo: "",
    fechaIngreso: new Date().toISOString().split("T")[0],
    estado: "Pendiente",
    diagnostico: "",
    total: 0,
    vehiculoId: "",
    mecanicoId: 1,
    sucursalId: 1,
    servicioId: 1,
};

export default function OrdenesPage() {
    const [ordenes, setOrdenes] = useState([]);
    const [vehiculos, setVehiculos] = useState([]);
    const [form, setForm] = useState(FORM_INICIAL);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [dataOrdenes, dataVehiculos] = await Promise.all([
                apiFetch("/ordenes"),
                apiFetch("/vehiculos"),
            ]);
            setOrdenes(dataOrdenes);
            setVehiculos(dataVehiculos);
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
            codigo: form.codigo,
            fechaIngreso: form.fechaIngreso,
            estado: form.estado,
            diagnostico: form.diagnostico,
            total: Number(form.total),
            vehiculo: { id: Number(form.vehiculoId) },
            mecanicoId: Number(form.mecanicoId),
            sucursalId: Number(form.sucursalId),
            servicioId: Number(form.servicioId),
        };

        try {
            if (editId) {
                await apiFetch(`/ordenes/${editId}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/ordenes", {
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

    const iniciarEdicion = (o) => {
        setEditId(o.id);
        setForm({
            codigo: o.codigo,
            fechaIngreso: o.fechaIngreso,
            estado: o.estado,
            diagnostico: o.diagnostico || "",
            total: o.total || 0,
            vehiculoId: o.vehiculo?.id || "",
            mecanicoId: o.mecanicoId || 1,
            sucursalId: o.sucursalId || 1,
            servicioId: o.servicioId || 1,
        });
    };

    const cancelarEdicion = () => {
        setEditId(null);
        setForm(FORM_INICIAL);
        setError("");
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar esta orden de trabajo?")) return;
        setError("");
        try {
            await apiFetch(`/ordenes/${id}`, { method: "DELETE" });
            cargarDatos();
        } catch (err) {
            setError("No se puede eliminar: elimina primero los repuestos asociados a esta orden.");
        }
    };

    const badgeEstado = (estado) => {
        if (estado === "Listo" || estado === "Entregado") return "bg-success";
        if (estado === "En Proceso") return "bg-primary";
        return "bg-warning text-dark";
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-3">
                <i className="bi bi-clipboard2-check-fill text-warning me-2"></i>Órdenes de Trabajo
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-dark text-white fw-semibold">
                    {editId ? `Editando Orden #${editId}` : "Crear Nueva Orden de Trabajo"}
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-2">
                            <label className="form-label">Código (Opcional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Auto OT-..."
                                value={form.codigo}
                                onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Vehículo</label>
                            <select
                                className="form-select"
                                value={form.vehiculoId}
                                onChange={(e) => setForm({ ...form, vehiculoId: e.target.value })}
                                required
                            >
                                <option value="">Seleccione vehículo...</option>
                                {vehiculos.map((v) => (
                                    <option key={v.id} value={v.id}>
                                        {v.patente} — {v.marca} {v.modelo}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Fecha Ingreso</label>
                            <input
                                type="date"
                                className="form-control"
                                value={form.fechaIngreso}
                                onChange={(e) => setForm({ ...form, fechaIngreso: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Estado</label>
                            <select
                                className="form-select"
                                value={form.estado}
                                onChange={(e) => setForm({ ...form, estado: e.target.value })}
                            >
                                <option value="Pendiente">Pendiente</option>
                                <option value="En Proceso">En Proceso</option>
                                <option value="Listo">Listo</option>
                                <option value="Entregado">Entregado</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Total ($ CLP)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.total}
                                onChange={(e) => setForm({ ...form, total: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12">
                            <label className="form-label">Diagnóstico / Trabajos a realizar</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Detalle de la falla o mantención..."
                                value={form.diagnostico}
                                onChange={(e) => setForm({ ...form, diagnostico: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-warning fw-semibold">
                                <i className="bi bi-save me-1"></i>
                                {editId ? "Guardar Cambios" : "Crear Orden"}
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
                            <th>Código</th>
                            <th>Fecha</th>
                            <th>Vehículo</th>
                            <th>Diagnóstico</th>
                            <th>Estado</th>
                            <th>Total</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cargando ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4">Cargando órdenes...</td>
                            </tr>
                        ) : ordenes.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4 text-muted">No hay órdenes registradas.</td>
                            </tr>
                        ) : (
                            ordenes.map((o) => (
                                <tr key={o.id}>
                                    <td className="fw-bold">{o.codigo}</td>
                                    <td>{o.fechaIngreso}</td>
                                    <td>
                                        {o.vehiculo ? `${o.vehiculo.patente} (${o.vehiculo.marca} ${o.vehiculo.modelo})` : "-"}
                                    </td>
                                    <td>{o.diagnostico}</td>
                                    <td>
                                        <span className={`badge ${badgeEstado(o.estado)}`}>{o.estado}</span>
                                    </td>
                                    <td className="fw-semibold">${Number(o.total || 0).toLocaleString("es-CL")}</td>
                                    <td className="text-end">
                                        <button
                                            className="btn btn-sm btn-outline-warning me-2"
                                            onClick={() => iniciarEdicion(o)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => eliminar(o.id)}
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