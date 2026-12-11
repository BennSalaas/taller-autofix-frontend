import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import RutaProtegida from './components/RutaProtegida';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Inicio from './pages/Inicio';
import ServiciosPublicos from './pages/ServiciosPublicos';
import SucursalesPublicas from './pages/SucursalesPublicas.jsx';
import RepuestosUsadosPage from './pages/RepuestosUsadosPage';
import MecanicoMovilPage from './pages/MecanicoMovilPage';
import PanelMecanico from './pages/mecanico/PanelMecanico';
import AdminSolicitudesPage from './pages/AdminSolicitudesPage.jsx';
import SucursalesPage from './pages/catalogo/SucursalesPage';
import MecanicosPage from './pages/catalogo/MecanicosPage';
import ServiciosPage from './pages/catalogo/ServiciosPage';
import RepuestosPage from './pages/catalogo/RepuestosPage';
import ClientesPage from './pages/taller/ClientesPage';
import VehiculosPage from './pages/taller/VehiculosPage';
import OrdenesPage from './pages/taller/OrdenesPage';
import DetalleRepuestosPage from './pages/taller/DetalleRepuestosPage';
import OrdenMecanicoPage from './pages/mecanico/OrdenMecanicoPage';
import MisOrdenesPage from './pages/cliente/MisOrdenesPage';
import PagarPage from './pages/cliente/PagarPage';
import PagoExitosoPage from './pages/cliente/PagoExitosoPage';
import PagoFallidoPage from './pages/cliente/PagoFallidoPage';
import MisSolicitudesPage from './pages/cliente/MisSolicitudesPage';
import Contacto from './pages/Contacto';
import CarritoRepuestos from './pages/CarritoRepuestos';
import Nosotros from './pages/Nosotros';
import { BlogsPage, BlogDetalle } from './pages/Blogs';

export default function App() {
    return (
        <Routes>
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/carrito" element={<CarritoRepuestos />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:id" element={<BlogDetalle />} />
            <Route element={<Layout />}>
                <Route path="/" element={<Inicio />} />
                <Route path="/servicios" element={<ServiciosPublicos />} />
                <Route path="/sucursales" element={<SucursalesPublicas />} />

                <Route element={<RutaProtegida />}>
                    <Route path="/repuestos-usados" element={<RepuestosUsadosPage />} />
                </Route>

                <Route element={<RutaProtegida roles={['CLIENTE', 'ADMIN']} />}>
                    <Route path="/mecanico-movil" element={<MecanicoMovilPage />} />
                    <Route path="/cliente/ordenes" element={<MisOrdenesPage />} />
                    <Route path="/cliente/solicitudes" element={<MisSolicitudesPage />} />
                    <Route path="/cliente/pagar/:id" element={<PagarPage />} />
                    <Route path="/cliente/pago-exitoso/:id" element={<PagoExitosoPage />} />
                    <Route path="/cliente/pago-fallido/:id" element={<PagoFallidoPage />} />
                </Route>

                <Route element={<RutaProtegida rol="MECANICO" />}>
                    <Route path="/mecanico" element={<PanelMecanico />} />
                    <Route path="/mecanico/orden/:id" element={<OrdenMecanicoPage />} />
                </Route>

                <Route element={<RutaProtegida rol="ADMIN" />}>
                    <Route path="/admin" element={<Navigate to="/admin/ordenes" replace />} />
                    <Route path="/admin/ordenes" element={<OrdenesPage />} />
                    <Route path="/admin/solicitudes" element={<AdminSolicitudesPage />} />
                    <Route path="/admin/detalle-repuestos" element={<DetalleRepuestosPage />} />
                    <Route path="/admin/clientes" element={<ClientesPage />} />
                    <Route path="/admin/vehiculos" element={<VehiculosPage />} />
                    <Route path="/admin/mecanicos" element={<MecanicosPage />} />
                    <Route path="/admin/servicios" element={<ServiciosPage />} />
                    <Route path="/admin/repuestos" element={<RepuestosPage />} />
                    <Route path="/admin/sucursales" element={<SucursalesPage />} />
                </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}