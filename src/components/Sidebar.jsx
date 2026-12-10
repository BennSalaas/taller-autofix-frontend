import { NavLink } from 'react-router-dom';

const Item = ({ to, children }) => (
    <NavLink to={to} className="nav-link">{children}</NavLink>
);

export default function Sidebar() {
    return (
        <aside className="af-sidebar bg-light border-end p-3">
            <nav className="nav nav-pills flex-column">
                <small className="text-uppercase text-muted fw-bold mb-1">Operación</small>
                <Item to="/admin/ordenes">Órdenes</Item>
                <Item to="/admin/solicitudes">Solicitudes móviles</Item>
                <Item to="/admin/detalle-repuestos">Detalle de repuestos</Item>

                <small className="text-uppercase text-muted fw-bold mt-3 mb-1">Personas</small>
                <Item to="/admin/clientes">Clientes</Item>
                <Item to="/admin/vehiculos">Vehículos</Item>
                <Item to="/admin/mecanicos">Mecánicos</Item>

                <small className="text-uppercase text-muted fw-bold mt-3 mb-1">Catálogo</small>
                <Item to="/admin/servicios">Servicios</Item>
                <Item to="/admin/repuestos">Repuestos</Item>
                <Item to="/admin/sucursales">Sucursales</Item>
            </nav>
        </aside>
    );
}