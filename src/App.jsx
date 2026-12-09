import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import CarritoPage from './pages/CarritoPage';

// --- Módulo 1 ---
import SucursalesPage from './pages/catalogo/SucursalesPage';
import MecanicosPage from './pages/catalogo/MecanicosPage';
import ServiciosPage from './pages/catalogo/ServiciosPage';
import RepuestosPage from './pages/catalogo/RepuestosPage';
// --- Fin Módulo 1 ---

// --- Módulo 2 ---
import ClientesPage from './pages/taller/ClientesPage';
import VehiculosPage from './pages/taller/VehiculosPage';
import OrdenesPage from './pages/taller/OrdenesPage';
import DetalleRepuestosPage from './pages/taller/DetalleRepuestosPage';
// --- Fin Módulo 2 ---

export default function App() {
    return (
        <CartProvider>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route element={<Layout />}>
                    <Route path="/" element={<Inicio />} />
                    <Route path="/carrito" element={<CarritoPage />} />

                    {/* --- Módulo 1 --- */}
                    <Route path="/sucursales" element={<SucursalesPage />} />
                    <Route path="/mecanicos" element={<MecanicosPage />} />
                    <Route path="/servicios" element={<ServiciosPage />} />
                    <Route path="/repuestos" element={<RepuestosPage />} />
                    {/* --- Fin Módulo 1 --- */}

                    {/* --- Módulo 2 --- */}
                    <Route path="/clientes" element={<ClientesPage />} />
                    <Route path="/vehiculos" element={<VehiculosPage />} />
                    <Route path="/ordenes" element={<OrdenesPage />} />
                    <Route path="/detalle-repuestos" element={<DetalleRepuestosPage />} />
                    {/* --- Fin Módulo 2 --- */}
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </CartProvider>
    );
}