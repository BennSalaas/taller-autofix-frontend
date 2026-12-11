import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api/apiFetch';
import { HERO_IMG } from '../utils/imagenes.js';
import { clp } from '../utils/formato';
import {
    HORARIO,
    TELEFONO_GRUA,
    TELEFONO_GRUA_LINK,
    WHATSAPP_LINK,
    WHATSAPP_TEXTO,
} from '../utils/contacto';

export default function Inicio() {
    const logueado = !!localStorage.getItem('token');
    const rol = localStorage.getItem('rol');
    const [servicios, setServicios] = useState([]);

    useEffect(() => {
        apiFetch('/api/servicios').then(setServicios).catch(() => {});
    }, []);

    return (
        <div className="container">
            <div
                className="af-hero p-4 p-md-5 mb-4 text-white shadow"
                style={{ backgroundImage: `url(${HERO_IMG})` }}
            >
                <div className="af-hero-content col-lg-8">
                    <span className="badge bg-warning text-dark fw-bold px-3 py-2 mb-3">
                        ASISTENCIA EN RUTA
                    </span>
                    <h1 className="display-5 fw-bold mb-3">¿Tu vehículo se quedó detenido?</h1>
                    <p className="fs-5 text-light opacity-75 mb-4">
                        Llámanos y enviamos una grúa a tu ubicación.
                    </p>
                    <a href={`tel:${TELEFONO_GRUA_LINK}`} className="btn btn-autofix btn-lg px-4 fw-bold">
                        <i className="bi bi-telephone-fill me-2"></i>
                        {TELEFONO_GRUA}
                    </a>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-6">
                    <div className="card af-card h-100 shadow-sm">
                        <div className="card-body d-flex flex-column">
                            <h4 className="fw-bold">
                                <i className="bi bi-truck me-2"></i>Solicitar grúa
                            </h4>
                            <p className="text-muted">
                                Disponible para todo público, sin necesidad de registro. Llama al número y te atendemos.
                            </p>
                            <a href={`tel:${TELEFONO_GRUA_LINK}`} className="btn btn-autofix mt-auto fw-bold">
                                Llamar al {TELEFONO_GRUA}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card af-card h-100 shadow-sm">
                        <div className="card-body d-flex flex-column">
                            <h4 className="fw-bold">
                                <i className="bi bi-tools me-2"></i>Mecánico móvil
                            </h4>
                            <p className="text-muted">
                                Un mecánico va hasta donde estás. Servicio exclusivo para clientes registrados.
                            </p>
                            {rol === 'MECANICO' ? (
                                <Link to="/mecanico" className="btn btn-dark mt-auto fw-bold">
                                    Ir a mi panel
                                </Link>
                            ) : logueado ? (
                                <Link to="/mecanico-movil" className="btn btn-dark mt-auto fw-bold">
                                    Solicitar mecánico móvil
                                </Link>
                            ) : (
                                <div className="d-flex gap-2 mt-auto">
                                    <Link
                                        to="/login"
                                        state={{ from: { pathname: '/mecanico-movil' } }}
                                        className="btn btn-dark flex-fill fw-bold"
                                    >
                                        Iniciar sesión
                                    </Link>
                                    <Link to="/registro" className="btn btn-outline-dark flex-fill fw-bold">
                                        Registrarme
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="card af-card shadow-sm mb-4">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="fw-bold mb-0">Servicios que realizamos</h5>
                        <Link to="/servicios" className="small">Ver todos</Link>
                    </div>
                    {servicios.length === 0 ? (
                        <p className="text-muted mb-0">Pronto publicaremos nuestros servicios.</p>
                    ) : (
                        <ul className="list-group list-group-flush">
                            {servicios.map((s) => (
                                <li key={s.id} className="list-group-item d-flex justify-content-between align-items-start px-0">
                                    <div>
                                        <div className="fw-semibold">{s.nombre}</div>
                                        <small className="text-muted">{s.descripcion}</small>
                                    </div>
                                    <span className="text-nowrap fw-bold ms-3">{clp(s.precioManoObra)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <h5 className="fw-bold mb-3">Contacto</h5>
            <div className="row g-3 mb-5">
                <div className="col-md-4">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-decoration-none">
                        <div className="af-trust-bar p-3 shadow-sm h-100">
                            <div className="fw-bold text-dark">
                                <i className="bi bi-whatsapp text-success me-2"></i>WhatsApp
                            </div>
                            <small className="text-muted">{WHATSAPP_TEXTO}</small>
                        </div>
                    </a>
                </div>
                <div className="col-md-4">
                    <a href={`tel:${TELEFONO_GRUA_LINK}`} className="text-decoration-none">
                        <div className="af-trust-bar p-3 shadow-sm h-100">
                            <div className="fw-bold text-dark">
                                <i className="bi bi-telephone-fill me-2"></i>Grúa y emergencias
                            </div>
                            <small className="text-muted">{TELEFONO_GRUA}</small>
                        </div>
                    </a>
                </div>
                <div className="col-md-4">
                    <Link to="/sucursales" className="text-decoration-none">
                        <div className="af-trust-bar p-3 shadow-sm h-100">
                            <div className="fw-bold text-dark">
                                <i className="bi bi-geo-alt-fill me-2"></i>Sucursales
                            </div>
                            <small className="text-muted">Puente Alto y La Florida · {HORARIO}</small>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}