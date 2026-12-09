import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const navigate = useNavigate();
    const { totalItems } = useCart();
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const rol = localStorage.getItem('rol');
    const esAdmin = rol === 'ADMIN';

    const salir = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('rol');
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark af-navbar shadow-sm px-4">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
                    <span className="badge bg-warning text-dark">AUTOFIX</span>
                    <span>Taller Mecánico & Repuestos</span>
                </Link>

                <div className="navbar-nav me-auto ms-3 flex-row gap-3">
                    <NavLink to="/" end className="nav-link">
                        Inicio
                    </NavLink>
                    <NavLink to="/repuestos" className="nav-link">
                        Tienda de Repuestos
                    </NavLink>
                    <NavLink to="/servicios" className="nav-link">
                        Servicios de Taller
                    </NavLink>
                    <NavLink to="/sucursales" className="nav-link">
                        Sucursales
                    </NavLink>
                </div>

                <div className="d-flex align-items-center gap-3">
                    <Link to="/carrito" className="btn btn-warning btn-sm fw-bold">
                        Carrito ({totalItems})
                    </Link>

                    {token ? (
                        <>
                            <span className={`badge ${esAdmin ? 'bg-danger' : 'bg-info text-dark'}`}>
                                {esAdmin ? 'Admin' : 'Cliente'}: {username}
                            </span>
                            <button className="btn btn-outline-light btn-sm" onClick={salir}>
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-outline-light btn-sm">
                            Iniciar sesión
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}