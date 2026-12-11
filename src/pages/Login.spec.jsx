import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Login from './Login';
import { esperar, limpiarSesion, respuestaJson } from '../test/ayudas';

function montar() {
    return render(
        <MemoryRouter initialEntries={['/login']}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<div>Pantalla inicio</div>} />
                <Route path="/admin" element={<div>Pantalla admin</div>} />
                <Route path="/mecanico" element={<div>Pantalla mecanico</div>} />
            </Routes>
        </MemoryRouter>
    );
}

function escribir(usuario, clave) {
    const campos = document.querySelectorAll('input');
    fireEvent.change(campos[0], { target: { value: usuario } });
    fireEvent.change(campos[1], { target: { value: clave } });
}

describe('Login', () => {
    beforeEach(limpiarSesion);
    afterEach(limpiarSesion);

    it('renderiza el formulario con usuario, contraseña y boton', () => {
        montar();
        expect(screen.getByText('Acceso a Cuenta')).toBeTruthy();
        expect(screen.getByText('Usuario')).toBeTruthy();
        expect(screen.getByText('Contraseña')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Iniciar sesión' })).toBeTruthy();
    });

    it('actualiza el estado del formulario cuando el usuario escribe', () => {
        montar();
        escribir('ana', '1234');
        const campos = document.querySelectorAll('input');
        expect(campos[0].value).toBe('ana');
        expect(campos[1].value).toBe('1234');
    });

    it('no muestra ningun error al inicio', () => {
        montar();
        expect(document.querySelector('.alert-danger')).toBeNull();
    });

    it('guarda la sesion y envia a un administrador a /admin', async () => {
        spyOn(window, 'fetch').and.returnValue(
            respuestaJson({ token: 'abc', username: 'admin', rol: 'ADMIN' })
        );
        montar();
        escribir('admin', 'admin123');
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
        await esperar(() => screen.queryByText('Pantalla admin'));
        expect(localStorage.getItem('token')).toBe('abc');
        expect(localStorage.getItem('rol')).toBe('ADMIN');
    });

    it('envia a un cliente al inicio', async () => {
        spyOn(window, 'fetch').and.returnValue(
            respuestaJson({ token: 'abc', username: 'ana', rol: 'CLIENTE' })
        );
        montar();
        escribir('ana', '1234');
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
        await esperar(() => screen.queryByText('Pantalla inicio'));
    });

    it('envia a un mecanico a su panel', async () => {
        spyOn(window, 'fetch').and.returnValue(
            respuestaJson({ token: 'abc', username: 'pedro', rol: 'MECANICO' })
        );
        montar();
        escribir('pedro', '1234');
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
        await esperar(() => screen.queryByText('Pantalla mecanico'));
    });

    it('muestra el mensaje de error cuando las credenciales son invalidas', async () => {
        spyOn(window, 'fetch').and.returnValue(
            respuestaJson({ message: 'Credenciales inválidas' }, 403)
        );
        montar();
        escribir('ana', 'mala');
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
        await esperar(() => document.querySelector('.alert-danger'));
        expect(document.querySelector('.alert-danger').textContent).toBe('Credenciales inválidas');
        expect(localStorage.getItem('token')).toBeNull();
    });

    it('llama al endpoint de login con metodo POST', async () => {
        const espia = spyOn(window, 'fetch').and.returnValue(
            respuestaJson({ token: 'abc', username: 'ana', rol: 'CLIENTE' })
        );
        montar();
        escribir('ana', '1234');
        fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
        await esperar(() => espia.calls.count() > 0);
        const [url, opciones] = espia.calls.mostRecent().args;
        expect(url).toContain('/api/v1/auth/login');
        expect(opciones.method).toBe('POST');
    });
});