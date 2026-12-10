import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function RutaProtegida({ rol, roles }) {
    const location = useLocation();
    const token = localStorage.getItem('token');
    const rolActual = localStorage.getItem('rol');
    const permitidos = roles || (rol ? [rol] : null);

    if (!token) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }
    if (permitidos && !permitidos.includes(rolActual)) {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
}