import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import {
    HORARIO,
    TELEFONO_GRUA,
    TELEFONO_GRUA_LINK,
    WHATSAPP_LINK,
    WHATSAPP_TEXTO,
} from '../utils/contacto';

export default function Layout() {
    const { pathname } = useLocation();
    const esAdmin = localStorage.getItem('rol') === 'ADMIN';
    const mostrarSidebar = esAdmin && pathname.startsWith('/admin');

    return (
        <div className="d-flex flex-column min-vh-100 bg-body-tertiary">
            <Navbar />
            <div className="d-flex flex-grow-1">
                {mostrarSidebar && <Sidebar />}
                <main className="flex-grow-1 p-4">
                    <Outlet />
                </main>
            </div>
            <footer className="bg-dark text-light py-3 mt-auto">
                <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small">
                    <span>© 2026 AutoFix Taller Mecánico &amp; Repuestos — Puente Alto / La Florida</span>
                    <span className="d-flex flex-wrap gap-3">
                        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-success text-decoration-none">
                            <i className="bi bi-whatsapp me-1"></i>{WHATSAPP_TEXTO}
                        </a>
                        <a href={`tel:${TELEFONO_GRUA_LINK}`} className="text-warning text-decoration-none">
                            <i className="bi bi-telephone-fill me-1"></i>Grúa {TELEFONO_GRUA}
                        </a>
                        <span className="text-secondary">{HORARIO}</span>
                    </span>
                </div>
            </footer>
        </div>
    );
}