import CrudPage from '../../components/CrudPage';

const campos = [
    { name: 'codigo', label: 'Código' },
    { name: 'nombre', label: 'Nombre' },
    { name: 'marca', label: 'Marca', opcional: true },
    { name: 'precio', label: 'Precio', type: 'number' },
    { name: 'stock', label: 'Stock', type: 'number' },
    { name: 'stockCritico', label: 'Stock crítico', type: 'number' },
];

export default function RepuestosPage() {
    return <CrudPage titulo="Repuestos" endpoint="/api/repuestos" campos={campos} />;
}