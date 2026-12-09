import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { useCart } from '../context/CartContext';

export default function Inicio() {
    const [repuestos, setRepuestos] = useState([]);
    const [servicios, setServicios] = useState([]);
    const [mensaje, setMensaje] = useState('');
    const { agregarProducto } = useCart();

    useEffect(() => {
        apiFetch('/api/repuestos').then((data) => setRepuestos(data.slice(0, 4))).catch(() => {});
        apiFetch('/api/servicios').then((data) => setServicios(data.slice(0, 4))).catch(() => {});
    }, []);

    const handleAgregar = (prod) => {
        const res = agregarProducto(prod, 1);
        setMensaje(res.ok ? `"${prod.nombre}" agregado al carrito.` : res.mensaje);
        setTimeout(() => setMensaje(''), 3000);
    };

    return (
        <div className="container">
            {/* Hero Principal */}
            <div className="p-5 mb-4 bg-dark text-white rounded-3 shadow">
                <div className="col-lg-8">
                    <span className="badge bg-warning text-dark mb-2">Servicio Automotriz Certificado</span>
                    <h1 className="display-5 fw-bold">Repuestos Originales y Mantención Integral para tu Vehículo</h1>
                    <p className="fs-5 text-light opacity-75">
                        Compra repuestos con stock verificado en línea o agenda tu mantención preventiva con nuestros especialistas.
                    </p>
                    <div className="d-flex gap-3 mt-4">
                        <Link to="/repuestos" className="btn btn-warning btn-lg fw-bold">
                            Ver Catálogo de Repuestos
                        </Link>
                        <Link to="/servicios" className="btn btn-outline-light btn-lg">
                            Nuestros Servicios
                        </Link>
                    </div>
                </div>
            </div>

            {mensaje && <div className="alert alert-success">{mensaje}</div>}

            {/* Repuestos Destacados */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold mb-0">Repuestos Destacados</h4>
                <Link to="/repuestos" className="btn btn-sm btn-outline-primary">
                    Ver todo el inventario →
                </Link>
            </div>

            <div className="row g-3 mb-5">
                {repuestos.map((r) => (
                    <div className="col-md-6 col-lg-3" key={r.id}>
                        <div className="card h-100 shadow-sm">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <span className="badge bg-secondary">{r.marca || 'Original'}</span>
                                    <span className={`badge ${r.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                        Stock: {r.stock}
                                    </span>
                                </div>
                                <h6 className="card-title fw-bold">{r.nombre}</h6>
                                <small className="text-muted mb-3">Cód: {r.codigo}</small>
                                <div className="mt-auto">
                                    <div className="fs-5 fw-bold text-primary mb-2">
                                        ${Number(r.precio).toLocaleString('es-CL')}
                                    </div>
                                    <button
                                        className="btn btn-primary w-100 btn-sm"
                                        disabled={r.stock <= 0}
                                        onClick={() => handleAgregar(r)}
                                    >
                                        {r.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Servicios del Taller */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold mb-0">Servicios de Taller Mecánico</h4>
                <Link to="/servicios" className="btn btn-sm btn-outline-dark">
                    Ver tarifas y tiempos →
                </Link>
            </div>

            <div className="row g-3">
                {servicios.map((s) => (
                    <div className="col-md-6" key={s.id}>
                        <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <h6 className="fw-bold">{s.nombre}</h6>
                                    <span className="fw-bold text-success">
                                        ${Number(s.precioManoObra).toLocaleString('es-CL')}
                                    </span>
                                </div>
                                <p className="text-muted small mb-1">{s.descripcion}</p>
                                <small className="text-secondary">
                                    Tiempo estimado: {s.tiempoEstimadoHrs} hrs
                                </small>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}