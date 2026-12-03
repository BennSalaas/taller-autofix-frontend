import CrudPage from '../../components/CrudPage';

const campos = [
    { name: 'run', label: 'RUN' },
    { name: 'nombre', label: 'Nombre' },
    { name: 'especialidad', label: 'Especialidad' },
    { name: 'correo', label: 'Correo', type: 'email' },
    { name: 'activo', label: 'Activo', type: 'checkbox' },
];

export default function MecanicosPage() {
    return <CrudPage titulo="Mecánicos" endpoint="/api/mecanicos" campos={campos} />;
}