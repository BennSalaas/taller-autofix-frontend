import CrudPage from '../../components/CrudPage';

const campos = [
    { name: 'nombre', label: 'Nombre' },
    { name: 'descripcion', label: 'Descripción', opcional: true },
    { name: 'precioManoObra', label: 'Precio mano de obra', type: 'number' },
    { name: 'tiempoEstimadoHrs', label: 'Tiempo estimado (hrs)', type: 'number', step: '0.1' },
];

export default function ServiciosPage() {
    return <CrudPage titulo="Servicios" endpoint="/api/servicios" campos={campos} />;
}