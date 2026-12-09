import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { useCart } from '../context/CartContext';
import {
    HERO_IMG,
    FALLBACK_IMG,
    obtenerImagenRepuesto,
    obtenerImagenServicio,
} from '../utils/imagenes';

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
            {/* Hero con fotografía automotriz */}
            <div
                className="af-hero p-4 p-md-5 mb-4 text-white shadow"
                style={{ backgroundImage: `url(${HERO_IMG})` }}
            >
                <div className="af-hero-content col-lg-8">
                    <span className="badge bg-warning text-dark fw-bold px-3 py-2 mb-3">
                        SERVICIO AUTOMOTRIZ CERTIFICADO
                    </span>
                    <h1 className="display-5 fw-bold mb-3">
                        Repuestos Originales y Mantención Integral para tu Vehículo
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-4">
                        Compra repuestos con stock verificado en tiempo real o revisa nuestras tarifas de taller mecánico especializado.
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                        <Link to="/repuestos" className="btn btn-autofix btn-lg px-4">
                            Explorar Catálogo
                        </Link>
                        <Link to="/servicios" className="btn btn-outline-light btn-lg px-4">
                            Ver Servicios
                        </Link>
                    </div>
                </div>
            </div>

            {/* Franja de confianza */}
            <div className="row g-3 mb-5">
                <div className="col-md-4">
                    <div className="af-trust-bar p-3 shadow-sm h-100">
                        <div className="fw-bold text-dark">Stock Verificado en Línea</div>
                        <small className="text-muted">Disponibilidad inmediata en sucursales Puente Alto y La Florida.</small>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="af-trust-bar p-3 shadow-sm h-100">
                        <div className="fw-bold text-dark">Marcas Originales y OEM</div>
                        <small className="text-muted">Bosch, Mobil 1, Mann-Filter, NGK, Monroe y Valeo con garantía.</small>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="af-trust-bar p-3 shadow-sm h-100">
                        <div className="fw-bold text-dark">Diagnóstico Computarizado</div>
                        <small className="text-muted">Técnicos certificados y equipamiento OBD-II multimarca.</small>
                    </div>
                </div>
            </div>

            {mensaje && <div className="alert alert-success shadow-sm">{mensaje}</div>}

            {/* Repuestos Destacados con imagen */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h4 className="fw-bold mb-0">Repuestos Destacados</h4>
                    <small className="text-muted">Selección con entrega y retiro inmediato</small>
                </div>
                <Link to="/repuestos" className="btn btn-sm btn-outline-dark fw-semibold">
                    Ver inventario completo →
                </Link>
            </div>

            <div className="row g-4 mb-5">
                {repuestos.map((r) => (
                    <div className="col-md-6 col-lg-3" key={r.id}>
                        <div className="card af-card h-100 shadow-sm">
                            <img
                                src={obtenerImagenRepuesto(r.nombre)}
                                alt={r.nombre}
                                className="af-card-img"
                                onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                            />
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="badge bg-dark">{r.marca || 'OEM'}</span>
                                    <span className={`badge ${r.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                        Stock: {r.stock}
                                    </span>
                                </div>
                                <h6 className="card-title fw-bold mb-1">{r.nombre}</h6>
                                <small className="text-muted mb-3">Cód: {r.codigo}</small>
                                <div className="mt-auto">
                                    <div className="fs-5 fw-bold text-dark mb-2">
                                        ${Number(r.precio).toLocaleString('es-CL')}
                                    </div>
                                    <button
                                        className="btn btn-autofix w-100 btn-sm"
                                        disabled={r.stock <= 0}
                                        onClick={() => handleAgregar(r)}
                                    >
                                        {r.stock > 0 ? '+ Agregar al Carrito' : 'Sin Stock'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Servicios del Taller con imagen */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h4 className="fw-bold mb-0">Servicios de Taller Mecánico</h4>
                    <small className="text-muted">Mano de obra especializada y tiempos estimados</small>
                </div>
                <Link to="/servicios" className="btn btn-sm btn-outline-dark fw-semibold">
                    Ver todos los servicios →
                </Link>
            </div>

            <div className="row g-4">
                {servicios.map((s) => (
                    <div className="col-md-6" key={s.id}>
                        <div className="card af-card h-100 shadow-sm">
                            <div className="row g-0 h-100">
                                <div className="col-sm-5">
                                    <img
                                        src={obtenerImagenServicio(s.nombre)}
                                        alt={s.nombre}
                                        className="af-service-img h-100"
                                        onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                                    />
                                </div>
                                <div className="col-sm-7">
                                    <div className="card-body d-flex flex-column h-100">
                                        <h6 className="fw-bold mb-1">{s.nombre}</h6>
                                        <p className="text-muted small mb-2">{s.descripcion}</p>
                                        <div className="mt-auto d-flex justify-content-between align-items-center">
                                            <span className="badge bg-light text-dark border">
                                                ⏱ {s.tiempoEstimadoHrs} hrs
                                            </span>
                                            <span className="fw-bold text-success fs-6">
                                                ${Number(s.precioManoObra).toLocaleString('es-CL')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}