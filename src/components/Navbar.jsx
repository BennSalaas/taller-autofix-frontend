import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const salir = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };
    return (
        <nav className="navbar navbar-dark bg-dark px-3">
            <span className="navbar-brand">Taller Mecánico</span>
            <button className="btn btn-outline-light btn-sm" onClick={salir}>Cerrar sesión</button>
        </nav>
    );
}