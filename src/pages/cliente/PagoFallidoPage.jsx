import { Link, useLocation, useParams } from 'react-router-dom';

export default function PagoFallidoPage() {
    const { id } = useParams();
    const { state } = useLocation();

    return (
        <div className="container" style={{ maxWidth: 560 }}>
            <div className="card border-danger shadow-sm p-4 text-center">
                <h4 className="text-danger">
                    <i className="bi bi-x-circle me-2"></i>No se pudo realizar el pago
                </h4>
                <p className="text-muted">{state?.mensaje || 'Ocurrió un error al procesar el pago.'}</p>
                <div className="d-flex gap-2 justify-content-center">
                    <Link to={`/cliente/pagar/${id}`} className="btn btn-autofix fw-bold">Volver a intentar</Link>
                    <Link to="/cliente/ordenes" className="btn btn-outline-dark">Mis órdenes</Link>
                </div>
            </div>
        </div>
    );
}