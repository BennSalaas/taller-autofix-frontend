import { render, screen, fireEvent } from '@testing-library/react';
import CrudPage from './CrudPage';
import { esperar, respuestaJson } from '../test/ayudas';

const campos = [
    { name: 'nombre', label: 'Nombre' },
    { name: 'precio', label: 'Precio', type: 'number' },
];

const filas = [
    { id: 1, nombre: 'Aceite', precio: 5000 },
    { id: 2, nombre: 'Filtro', precio: 3000 },
];

function montar() {
    return render(<CrudPage titulo="Repuestos" endpoint="/repuestos" campos={campos} />);
}

describe('CrudPage', () => {
    it('renderiza el titulo y una fila por cada registro', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson(filas));
        montar();
        expect(screen.getByText('Repuestos')).toBeTruthy();
        await esperar(() => screen.queryByText('Aceite'));
        expect(screen.getByText('Filtro')).toBeTruthy();
        expect(document.querySelectorAll('tbody tr').length).toBe(2);
    });

    it('muestra un encabezado por cada campo mas la columna de acciones', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson(filas));
        montar();
        await esperar(() => screen.queryByText('Aceite'));
        const encabezados = Array.from(document.querySelectorAll('thead th')).map((th) => th.textContent);
        expect(encabezados).toEqual(['Nombre', 'Precio', 'Acciones']);
    });

    it('muestra el error solo cuando la carga falla', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson({ message: 'Sin permisos' }, 403));
        montar();
        await esperar(() => document.querySelector('.alert-danger'));
        expect(document.querySelector('.alert-danger').textContent).toBe('Sin permisos');
    });

    it('no muestra alerta de error cuando la carga es correcta', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson(filas));
        montar();
        await esperar(() => screen.queryByText('Aceite'));
        expect(document.querySelector('.alert-danger')).toBeNull();
    });

    it('cambia el estado del formulario al escribir', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson([]));
        montar();
        const entrada = document.querySelector('input[type="text"]');
        fireEvent.change(entrada, { target: { value: 'Bujia' } });
        expect(entrada.value).toBe('Bujia');
    });

    it('cargar un registro para editar cambia el boton a Actualizar', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson(filas));
        montar();
        await esperar(() => screen.queryByText('Aceite'));
        fireEvent.click(screen.getAllByText('Editar')[0]);
        expect(screen.getByText('Actualizar')).toBeTruthy();
        expect(document.querySelector('input[type="text"]').value).toBe('Aceite');
    });

    it('crea un registro con POST al enviar el formulario', async () => {
        const espia = spyOn(window, 'fetch').and.callFake(() => respuestaJson([]));
        montar();
        fireEvent.change(document.querySelector('input[type="text"]'), { target: { value: 'Bujia' } });
        fireEvent.change(document.querySelector('input[type="number"]'), { target: { value: '1200' } });
        fireEvent.click(screen.getByText('Crear'));
        await esperar(() => espia.calls.allArgs().some(([, o]) => o && o.method === 'POST'));
        const post = espia.calls.allArgs().find(([, o]) => o && o.method === 'POST');
        expect(JSON.parse(post[1].body)).toEqual({ nombre: 'Bujia', precio: 1200 });
    });

    it('elimina un registro con DELETE cuando se confirma', async () => {
        const espia = spyOn(window, 'fetch').and.callFake(() => respuestaJson(filas));
        spyOn(window, 'confirm').and.returnValue(true);
        montar();
        await esperar(() => screen.queryByText('Aceite'));
        fireEvent.click(screen.getAllByText('Eliminar')[0]);
        await esperar(() => espia.calls.allArgs().some(([, o]) => o && o.method === 'DELETE'));
        const del = espia.calls.allArgs().find(([, o]) => o && o.method === 'DELETE');
        expect(del[0]).toContain('/api/v1/repuestos/1');
    });

    it('no elimina cuando el usuario cancela la confirmacion', async () => {
        const espia = spyOn(window, 'fetch').and.callFake(() => respuestaJson(filas));
        spyOn(window, 'confirm').and.returnValue(false);
        montar();
        await esperar(() => screen.queryByText('Aceite'));
        fireEvent.click(screen.getAllByText('Eliminar')[0]);
        const borrados = espia.calls.allArgs().filter(([, o]) => o && o.method === 'DELETE');
        expect(borrados.length).toBe(0);
    });
});