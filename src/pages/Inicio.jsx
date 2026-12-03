import { Link } from "react-router-dom";

export default function Inicio() {
    const modulos = [
        {
            titulo: "Clientes",
            descripcion: "Registro, actualización y administración de propietarios de vehículos.",
            ruta: "/clientes",
            icono: "bi-people-fill",
            color: "primary",
        },
        {
            titulo: "Vehículos",
            descripcion: "Control de patentes, marcas, modelos, kilometraje y dueño asociado.",
            ruta: "/vehiculos",
            icono: "bi-car-front-fill",
            color: "success",
        },
        {
            titulo: "Órdenes de Trabajo",
            descripcion: "Gestión de diagnósticos, estados de reparación y costos totales.",
            ruta: "/ordenes",
            icono: "bi-clipboard2-check-fill",
            color: "warning",
        },
        {
            titulo: "Detalle de Repuestos",
            descripcion: "Asignación de repuestos y cantidades utilizadas por cada orden.",
            ruta: "/detalle-repuestos",
            icono: "bi-tools",
            color: "danger",
        },
    ];

    return (
        <div className="container py-3">
            <div className="p-4 p-md-5 mb-4 rounded-3 bg-light border">
                <h1 className="display-6 fw-bold">Panel de Operaciones — Taller AutoFix</h1>
                <p className="col-md-8 fs-5 text-muted mb-0">
                    Sistema de gestión integral conectado a Spring Boot y SQLite. Selecciona un módulo para administrar sus registros.
                </p>
            </div>

            <div className="row g-4">
                {modulos.map((m) => (
                    <div className="col-md-6 col-lg-3" key={m.ruta}>
                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body d-flex flex-column">
                                <div className={`text-${m.color} fs-1 mb-2`}>
                                    <i className={`bi ${m.icono}`}></i>
                                </div>
                                <h5 className="card-title fw-bold">{m.titulo}</h5>
                                <p className="card-text text-muted small flex-grow-1">{m.descripcion}</p>
                                <Link to={m.ruta} className={`btn btn-outline-${m.color} mt-2`}>
                                    Gestionar {m.titulo}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}