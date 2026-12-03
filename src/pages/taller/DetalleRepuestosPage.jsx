import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";

const FORM_INICIAL = {
    ordenTrabajoId: "",
    repuestoId: 1,
    nombreRepuesto: "",
    cantidad: 1,
    precioUnitario: 0,
};

export default function DetalleRepuestosPage() {
    const [detalles, setDetalles] = useState([]);
    const [ordenes, setOrdenes] = useState([]);
    const [form, setForm] = useState(FORM_INICIAL);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [dataDetalles, dataOrdenes] = await Promise.all([
                apiFetch("/detalle-repuestos"),
                apiFetch("/ordenes"),
            ]);
            setDetalles(dataDetalles);
            setOrdenes(dataOrdenes);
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
            ordenTrabajo: { id: Number(form.ordenTrabajoId) },
            repuestoId: Number(form.repuestoId),
            nombreRepuesto: form.nombreRepuesto,
            cantidad: Number(form.cantidad),
            precioUnitario: Number(form.precioUnitario),
        };

        try {
            if (editId) {
                await apiFetch(`/detalle-repuestos/${editId}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });
            } else {
                await apiFetch("/detalle-repuestos", {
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

    const iniciarEdicion = (d) => {
        setEditId(d.id);
        setForm({
            ordenTrabajoId: d.ordenTrabajo?.id || "",
            repuestoId: d.repuestoId || 1,
            nombreRepuesto: d.nombreRepuesto || "",
            cantidad: d.cantidad || 1,
            precioUnitario: d.precioUnitario || 0,
        });
    };

    const cancelarEdicion = () => {
        setEditId(null);
        setForm(FORM_INICIAL);
        setError("");
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Seguro que deseas quitar este repuesto de la orden?")) return;
        setError("");
        try {
            await apiFetch(`/detalle-repuestos/${id}`, { method: "DELETE" });
            cargarDatos();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-3">
                <i className="bi bi-tools text-danger me-2"></i>Detalle de Repuestos por Orden
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-danger text-white fw-semibold">
                    {editId ? `Editando Detalle #${editId}` : "Asignar Repuesto a Orden de Trabajo"}
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-3">
                            <label className="form-label">Orden de Trabajo</label>
                            <select
                                className="form-select"
                                value={form.ordenTrabajoId}
                                onChange={(e) => setForm({ ...form, ordenTrabajoId: e.target.value })}
                                required
                            >
                                <option value="">Seleccione orden...</option>
                                {ordenes.map((o) => (
                                    <option key={o.id} value={o.id}>
                                        {o.codigo} — {o.vehiculo?.patente}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">ID Repuesto</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.repuestoId}
                                onChange={(e) => setForm({ ...form, repuestoId: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Nombre Repuesto</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Ej: Bujía Iridium"
                                value={form.nombreRepuesto}
                                onChange={(e) => setForm({ ...form, nombreRepuesto: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Cantidad</label>
                            <input
                                type="number"
                                min="1"
                                className="form-control"
                                value={form.cantidad}
                                onChange={(e) => setForm({ ...form, cantidad: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Precio Unitario ($)</label>
                            <input
                                type="number"
                                min="0"
                                className="form-control"
                                value={form.precioUnitario}
                                onChange={(e) => setForm({ ...form, precioUnitario: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-danger">
                                <i className="bi bi-save me-1"></i>
                                {editId ? "Guardar Cambios" : "Agregar Repuesto"}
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
                            <th>Orden</th>
                            <th>Repuesto</th>
                            <th>Cantidad</th>
                            <th>Precio Unit.</th>
                            <th>Subtotal</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cargando ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4">Cargando detalles...</td>
                            </tr>
                        ) : detalles.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-4 text-muted">No hay repuestos asignados.</td>
                            </tr>
                        ) : (
                            detalles.map((d) => (
                                <tr key={d.id}>
                                    <td>{d.id}</td>
                                    <td className="fw-bold">{d.ordenTrabajo?.codigo || "-"}</td>
                                    <td>{d.nombreRepuesto} (ID #{d.repuestoId})</td>
                                    <td>{d.cantidad}</td>
                                    <td>${Number(d.precioUnitario || 0).toLocaleString("es-CL")}</td>
                                    <td className="fw-semibold">
                                        ${Number((d.cantidad || 0) * (d.precioUnitario || 0)).toLocaleString("es-CL")}
                                    </td>
                                    <td className="text-end">
                                        <button
                                            className="btn btn-sm btn-outline-warning me-2"
                                            onClick={() => iniciarEdicion(d)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => eliminar(d.id)}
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