import { apiFetch } from './apiFetch';
import { respuestaJson, limpiarSesion } from '../test/ayudas';

describe('apiFetch', () => {
    beforeEach(limpiarSesion);
    afterEach(limpiarSesion);

    it('antepone /api/v1 cuando la ruta no lo trae', async () => {
        const espia = spyOn(window, 'fetch').and.returnValue(respuestaJson([]));
        await apiFetch('/clientes');
        expect(espia.calls.mostRecent().args[0]).toBe('http://localhost:8080/api/v1/clientes');
    });

    it('no duplica /api/v1 cuando la ruta ya lo trae', async () => {
        const espia = spyOn(window, 'fetch').and.returnValue(respuestaJson([]));
        await apiFetch('/api/clientes');
        expect(espia.calls.mostRecent().args[0]).toBe('http://localhost:8080/api/v1/clientes');
    });

    it('envia el token Bearer cuando existe sesion', async () => {
        localStorage.setItem('token', 'xyz');
        const espia = spyOn(window, 'fetch').and.returnValue(respuestaJson([]));
        await apiFetch('/clientes');
        expect(espia.calls.mostRecent().args[1].headers.Authorization).toBe('Bearer xyz');
    });

    it('no envia token a las rutas de autenticacion', async () => {
        localStorage.setItem('token', 'xyz');
        const espia = spyOn(window, 'fetch').and.returnValue(respuestaJson({ token: 'a' }));
        await apiFetch('/api/auth/login', { method: 'POST', body: '{}' });
        expect(espia.calls.mostRecent().args[1].headers.Authorization).toBeUndefined();
    });

    it('lanza un error con el mensaje del servidor cuando la respuesta falla', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson({ message: 'Registro en uso' }, 409));
        await expectAsync(apiFetch('/clientes/1', { method: 'DELETE' })).toBeRejectedWithError('Registro en uso');
    });

    it('lanza un error generico cuando el servidor no entrega mensaje', async () => {
        spyOn(window, 'fetch').and.returnValue(respuestaJson({}, 500));
        await expectAsync(apiFetch('/clientes')).toBeRejectedWithError('Error 500');
    });

    it('devuelve null cuando la respuesta no tiene cuerpo', async () => {
        spyOn(window, 'fetch').and.returnValue(Promise.resolve(new Response('', { status: 200 })));
        const datos = await apiFetch('/clientes/1', { method: 'DELETE' });
        expect(datos).toBeNull();
    });
});