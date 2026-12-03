import { NavLink } from 'react-router-dom';

const Item = ({ to, children }) => (
    <NavLink to={to} className="nav-link">{children}</NavLink>
);

export default function Sidebar() {
    return (
        <aside className="bg-light border-end p-3" style={{ width: 220 }}>
            <nav className="nav nav-pills flex-column">
                {/* --- Módulo 1 --- */}
                <Item to="/sucursales">Sucursales</Item>
                <Item to="/mecanicos">Mecánicos</Item>
                <Item to="/servicios">Servicios</Item>
                <Item to="/repuestos">Repuestos</Item>
                {/* --- Fin Módulo 1 --- */}

                {/* --- Módulo 2 --- */}

                {/* --- Fin Módulo 2 --- */}
            </nav>
        </aside>
    );
}