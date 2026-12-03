import CrudPage from '../../components/CrudPage';

const campos = [
    { name: 'nombre', label: 'Nombre' },
    { name: 'direccion', label: 'Dirección' },
    { name: 'comuna', label: 'Comuna' },
    { name: 'telefono', label: 'Teléfono', opcional: true },
];

export default function SucursalesPage() {
    return <CrudPage titulo="Sucursales" endpoint="/api/sucursales" campos={campos} />;
}