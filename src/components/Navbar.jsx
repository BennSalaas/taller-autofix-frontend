import { Link, NavLink, useNavigate } from 'react-router-dom';
import { TELEFONO_GRUA, TELEFONO_GRUA_LINK } from '../utils/contacto';

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const rol = localStorage.getItem('rol');
    const esAdmin = rol === 'ADMIN';
    const esMecanico = rol === 'MECANICO';
    const etiqueta = esAdmin ? 'Admin' : esMecanico ? 'Mecánico' : 'Cliente';

    const salir = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('rol');
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark af-navbar shadow-sm px-4">
            <div className="container-fluid flex-wrap gap-2">
                <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
                    <span className="badge bg-warning text-dark">AUTOFIX</span>
                    <span>Taller Mecánico</span>
                </Link>

                <div className="navbar-nav me-auto ms-3 flex-row flex-wrap gap-3">
                    <NavLink to="/" end className="nav-link">Inicio</NavLink>
                    <NavLink to="/servicios" className="nav-link">Servicios</NavLink>
                    <NavLink to="/sucursales" className="nav-link">Sucursales</NavLink>
                    {token && (
                        <NavLink to="/repuestos-usados" className="nav-link">Repuestos usados</NavLink>
                    )}
                    {!esMecanico && (
                        <NavLink to="/mecanico-movil" className="nav-link">Mecánico móvil</NavLink>
                    )}
                </div>

                <div className="d-flex align-items-center flex-wrap gap-2">
                    <a href={`tel:${TELEFONO_GRUA_LINK}`} className="btn btn-outline-warning btn-sm fw-bold">
                        <i className="bi bi-telephone-fill me-1"></i>Grúa {TELEFONO_GRUA}
                    </a>

                    {token ? (
                        <>
                            <span className={`badge ${esAdmin ? 'bg-danger' : esMecanico ? 'bg-success' : 'bg-info text-dark'}`}>
                                {etiqueta}: {username}
                            </span>
                            <button className="btn btn-outline-light btn-sm" onClick={salir}>
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline-light btn-sm">Iniciar sesión</Link>
                            <Link to="/registro" className="btn btn-light btn-sm">Registrarse</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}