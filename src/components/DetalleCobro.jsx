import { clp } from '../utils/formato';

export default function DetalleCobro({ orden }) {
    return (
        <table className="table table-sm align-middle mb-0">
            <thead>
            <tr>
                <th>Repuesto</th>
                <th className="text-center">Cant.</th>
                <th className="text-end">Precio</th>
                <th className="text-end">Subtotal</th>
            </tr>
            </thead>
            <tbody>
            {orden.repuestos.length === 0 ? (
                <tr><td colSpan={4} className="text-muted">Sin repuestos registrados.</td></tr>
            ) : (
                orden.repuestos.map((r) => (
                    <tr key={r.id}>
                        <td>{r.nombre}</td>
                        <td className="text-center">{r.cantidad}</td>
                        <td className="text-end">{clp(r.precioUnitario)}</td>
                        <td className="text-end">{clp(r.subtotal)}</td>
                    </tr>
                ))
            )}
            <tr>
                <td colSpan={3} className="text-end">Mano de obra{orden.servicio ? ` (${orden.servicio})` : ''}</td>
                <td className="text-end">{clp(orden.manoObra)}</td>
            </tr>
            </tbody>
            <tfoot>
            <tr>
                <th colSpan={3} className="text-end">Total</th>
                <th className="text-end">{clp(orden.total)}</th>
            </tr>
            </tfoot>
        </table>
    );
}