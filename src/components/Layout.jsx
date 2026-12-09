import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout() {
    const esAdmin = localStorage.getItem('rol') === 'ADMIN';

    return (
        <div className="d-flex flex-column min-vh-100 bg-body-tertiary">
            <Navbar />
            <div className="d-flex flex-grow-1">
                {esAdmin && <Sidebar />}
                <main className="flex-grow-1 p-4">
                    <Outlet />
                </main>
            </div>
            <footer className="bg-dark text-light py-3 mt-auto">
                <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
                    <span>© 2026 AutoFix Taller Mecánico & Repuestos — Puente Alto / La Florida</span>
                    <span className="text-secondary">Atención Lunes a Sábado 08:30 - 18:30 hrs</span>
                </div>
            </footer>
        </div>
    );
}