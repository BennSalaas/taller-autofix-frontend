import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { useCart } from '../context/CartContext';

export default function CarritoPage() {
    const {
        carrito,
        actualizarCantidad,
        eliminarProducto,
        vaciarCarrito,
        totalItems,
        subtotal,
        iva,
        total,
    } = useCart();

    const [datosCliente, setDatosCliente] = useState({
        nombreCliente: '',
        runCliente: '',
        correoCliente: '',
        telefonoCliente: '',
        patenteVehiculo: '',
        metodoPago: 'Webpay Débito',
    });

    const [procesando, setProcesando] = useState(false);
    const [error, setError] = useState('');
    const [boleta, setBoleta] = useState(null);

    const confirmarPago = async (e) => {
        e.preventDefault();
        if (carrito.length === 0) return;

        setError('');
        setProcesando(true);

        const payload = {
            ...datosCliente,
            items: carrito.map((item) => ({
                repuestoId: item.id,
                cantidad: item.cantidad,
            })),
        };

        try {
            const respuesta = await apiFetch('/api/compras/checkout', {
                method: 'POST',
                body: JSON.stringify(payload),
            });
            setBoleta({
                ...respuesta,
                detalle: [...carrito],
            });
            vaciarCarrito();
        } catch (err) {
            setError(err.message);
        } finally {
            setProcesando(false);
        }
    };

    if (boleta) {
        return (
            <div className="container" style={{ maxWidth: 680 }}>
                <div className="card border-success shadow-sm">
                    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Pago Confirmado - Comprobante Electrónico</h5>
                        <span className="badge bg-light text-dark">{boleta.codigoBoleta}</span>
                    </div>
                    <div className="card-body">
                        <div className="row mb-3">
                            <div className="col-sm-6">
                                <strong>Cliente:</strong> {boleta.cliente}
                                <br />
                                <strong>Fecha:</strong> {boleta.fecha}
                            </div>
                            <div className="col-sm-6 text-sm-end">
                                <strong>Método de Pago:</strong> {boleta.metodoPago}
                                <br />
                                <strong>Estado:</strong> <span className="text-success fw-bold">PAGADO</span>
                            </div>
                        </div>

                        <table className="table table-sm table-bordered">
                            <thead className="table-light">
                            <tr>
                                <th>Producto</th>
                                <th className="text-center">Cant.</th>
                                <th className="text-end">Precio Unit.</th>
                                <th className="text-end">Subtotal</th>
                            </tr>
                            </thead>
                            <tbody>
                            {boleta.detalle.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.nombre}</td>
                                    <td className="text-center">{item.cantidad}</td>
                                    <td className="text-end">${Number(item.precio).toLocaleString('es-CL')}</td>
                                    <td className="text-end">
                                        ${Number(item.precio * item.cantidad).toLocaleString('es-CL')}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>

                        <div className="text-end">
                            <div>Subtotal Neto: <strong>${Number(boleta.subtotal).toLocaleString('es-CL')}</strong></div>
                            <div>IVA (19%): <strong>${Number(boleta.iva).toLocaleString('es-CL')}</strong></div>
                            <h4 className="text-success mt-1">
                                Total Pagado: ${Number(boleta.total).toLocaleString('es-CL')}
                            </h4>
                        </div>

                        <div className="alert alert-info mt-3 mb-0 small">
                            El stock de los productos comprados fue descontado automáticamente en la base de datos H2 y la orden quedó registrada en el sistema.
                        </div>
                    </div>
                    <div className="card-footer d-flex justify-content-between">
                        <button className="btn btn-outline-secondary" onClick={() => window.print()}>
                            Imprimir Comprobante
                        </button>
                        <Link to="/repuestos" className="btn btn-primary" onClick={() => setBoleta(null)}>
                            Volver al Catálogo
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Carrito de Compras ({totalItems} {totalItems === 1 ? 'unidad' : 'unidades'})</h3>
                <Link to="/repuestos" className="btn btn-outline-primary btn-sm">
                    + Seguir agregando productos
                </Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {carrito.length === 0 ? (
                <div className="card card-body text-center py-5">
                    <h5 className="text-muted">Tu carrito está vacío</h5>
                    <p className="text-muted">Agrega repuestos desde el catálogo para simular una compra.</p>
                    <div>
                        <Link to="/repuestos" className="btn btn-primary">
                            Ir al Catálogo de Repuestos
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    <div className="col-lg-7">
                        <div className="table-responsive">
                            <table className="table align-middle border">
                                <thead className="table-light">
                                <tr>
                                    <th>Producto</th>
                                    <th>Precio</th>
                                    <th className="text-center">Cantidad</th>
                                    <th className="text-end">Subtotal</th>
                                    <th></th>
                                </tr>
                                </thead>
                                <tbody>
                                {carrito.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <div className="fw-semibold">{item.nombre}</div>
                                            <small className="text-muted">Stock disp.: {item.stock}</small>
                                        </td>
                                        <td>${Number(item.precio).toLocaleString('es-CL')}</td>
                                        <td className="text-center text-nowrap">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                                            >
                                                -
                                            </button>
                                            <span className="mx-2 fw-bold">{item.cantidad}</span>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                disabled={item.cantidad >= item.stock}
                                                onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                                            >
                                                +
                                            </button>
                                        </td>
                                        <td className="text-end fw-bold">
                                            ${Number(item.precio * item.cantidad).toLocaleString('es-CL')}
                                        </td>
                                        <td className="text-end">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => eliminarProducto(item.id)}
                                            >
                                                Quitar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="d-flex justify-content-between align-items-center">
                            <button type="button" className="btn btn-outline-danger btn-sm" onClick={vaciarCarrito}>
                                Vaciar carrito
                            </button>
                            <div className="text-end">
                                <div>Subtotal: <strong>${subtotal.toLocaleString('es-CL')}</strong></div>
                                <div>IVA (19%): <strong>${iva.toLocaleString('es-CL')}</strong></div>
                                <h5 className="mb-0 text-primary">Total: ${total.toLocaleString('es-CL')}</h5>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <form className="card card-body bg-light shadow-sm" onSubmit={confirmarPago}>
                            <h5 className="mb-3">Datos para la Compra y Pago</h5>

                            <div className="mb-2">
                                <label className="form-label">Nombre Completo *</label>
                                <input
                                    className="form-control"
                                    required
                                    placeholder="Juan Pérez"
                                    value={datosCliente.nombreCliente}
                                    onChange={(e) =>
                                        setDatosCliente({ ...datosCliente, nombreCliente: e.target.value })
                                    }
                                />
                            </div>

                            <div className="row g-2 mb-2">
                                <div className="col-6">
                                    <label className="form-label">RUT *</label>
                                    <input
                                        className="form-control"
                                        required
                                        placeholder="12.345.678-9"
                                        value={datosCliente.runCliente}
                                        onChange={(e) =>
                                            setDatosCliente({ ...datosCliente, runCliente: e.target.value })
                                        }
                                    />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Patente Vehículo *</label>
                                    <input
                                        className="form-control"
                                        required
                                        placeholder="ABCD-12"
                                        value={datosCliente.patenteVehiculo}
                                        onChange={(e) =>
                                            setDatosCliente({ ...datosCliente, patenteVehiculo: e.target.value })
                                        }
                                    />
                                </div>
                            </div>

                            <div className="mb-2">
                                <label className="form-label">Correo Electrónico *</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    required
                                    placeholder="cliente@correo.cl"
                                    value={datosCliente.correoCliente}
                                    onChange={(e) =>
                                        setDatosCliente({ ...datosCliente, correoCliente: e.target.value })
                                    }
                                />
                            </div>

                            <div className="mb-2">
                                <label className="form-label">Teléfono *</label>
                                <input
                                    className="form-control"
                                    required
                                    placeholder="+56 9 8765 4321"
                                    value={datosCliente.telefonoCliente}
                                    onChange={(e) =>
                                        setDatosCliente({ ...datosCliente, telefonoCliente: e.target.value })
                                    }
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Medio de Pago *</label>
                                <select
                                    className="form-select"
                                    value={datosCliente.metodoPago}
                                    onChange={(e) =>
                                        setDatosCliente({ ...datosCliente, metodoPago: e.target.value })
                                    }
                                >
                                    <option value="Webpay Débito">Webpay Débito (Redcompra)</option>
                                    <option value="Tarjeta de Crédito">Tarjeta de Crédito</option>
                                    <option value="Transferencia Bancaria">Transferencia Bancaria</option>
                                </select>
                            </div>

                            <button className="btn btn-success w-100 fw-bold py-2" disabled={procesando}>
                                {procesando
                                    ? 'Procesando pago...'
                                    : `Confirmar y Pagar $${total.toLocaleString('es-CL')}`}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}