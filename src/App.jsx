import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';

// --- Módulo 1 ---
import SucursalesPage from './pages/catalogo/SucursalesPage';
import MecanicosPage from './pages/catalogo/MecanicosPage';
import ServiciosPage from './pages/catalogo/ServiciosPage';
import RepuestosPage from './pages/catalogo/RepuestosPage';
// --- Fin Módulo 1 ---

export default function App() {
  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          {/* --- Módulo 1 --- */}
          <Route path="/sucursales" element={<SucursalesPage />} />
          <Route path="/mecanicos" element={<MecanicosPage />} />
          <Route path="/servicios" element={<ServiciosPage />} />
          <Route path="/repuestos" element={<RepuestosPage />} />
          {/* --- Fin Módulo 1 --- */}

          {/* --- Módulo 2 --- */}
          {/* --- Fin Módulo 2 --- */}
        </Route>
        <Route path="*" element={<Navigate to="/sucursales" replace />} />
      </Routes>
  );
}