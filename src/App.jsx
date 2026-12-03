import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import ClientesPage from "./pages/taller/ClientesPage";
import VehiculosPage from "./pages/taller/VehiculosPage";
import OrdenesPage from "./pages/taller/OrdenesPage";
import DetalleRepuestosPage from "./pages/taller/DetalleRepuestosPage";

export default function App() {
  return (
      <BrowserRouter>
        <div className="min-vh-100 bg-body-tertiary pb-5">
          <Navbar />
          <Routes>
            <Route path="/" element={<Inicio />} />

            {/* --- MÓDULO 2: Operaciones (Tu parte) --- */}
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/vehiculos" element={<VehiculosPage />} />
            <Route path="/ordenes" element={<OrdenesPage />} />
            <Route path="/detalle-repuestos" element={<DetalleRepuestosPage />} />

            {/* --- MÓDULO 1: Catálogo (Espacio reservado para tu parte) --- */}
            {/* /sucursales, /mecanicos, /servicios, /repuestos */}
          </Routes>
        </div>
      </BrowserRouter>
  );
}