import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm mb-4">
            <div className="container">
                <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
                    <i className="bi bi-wrench-adjustable-circle-fill text-warning fs-4"></i>
                    <span>AutoFix Taller</span>
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarAutoFix"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarAutoFix">
                    <ul className="navbar-nav ms-auto gap-1">
                        {/* --- MÓDULO 2: Operaciones (Tu parte) --- */}
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/clientes">
                                <i className="bi bi-people me-1"></i>Clientes
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/vehiculos">
                                <i className="bi bi-car-front me-1"></i>Vehículos
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/ordenes">
                                <i className="bi bi-clipboard2-check me-1"></i>Órdenes de Trabajo
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/detalle-repuestos">
                                <i className="bi bi-tools me-1"></i>Detalle Repuestos
                            </NavLink>
                        </li>

                        {/* --- MÓDULO 1: Catálogo (Juan... este es tu espacio reservado bro) --- */}
                        {/* Sucursales, Mecánicos, Servicios, Repuestos */}
                    </ul>
                </div>
            </div>
        </nav>
    );
}