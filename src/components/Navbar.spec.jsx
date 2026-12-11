import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { iniciarSesion, limpiarSesion } from '../test/ayudas';

function montar() {
    return render(
        <MemoryRouter>
            <Navbar />
        </MemoryRouter>
    );
}

describe('Navbar', () => {
    beforeEach(limpiarSesion);
    afterEach(limpiarSesion);

    it('muestra el telefono de la grua como enlace tel:', () => {
        montar();
        const enlace = screen.getByText(/Grúa/).closest('a');
        expect(enlace.getAttribute('href')).toMatch(/^tel:\+56/);
    });

    it('muestra iniciar sesion y registrarse cuando no hay sesion', () => {
        montar();
        expect(screen.getByText('Iniciar sesión')).toBeTruthy();
        expect(screen.getByText('Registrarse')).toBeTruthy();
        expect(screen.queryByText('Cerrar sesión')).toBeNull();
    });

    it('no muestra enlaces privados sin sesion', () => {
        montar();
        expect(screen.queryByText('Mis órdenes')).toBeNull();
        expect(screen.queryByText('Panel de administración')).toBeNull();
    });

    it('muestra los enlaces del cliente cuando hay sesion de cliente', () => {
        iniciarSesion('CLIENTE', 'ana');
        montar();
        expect(screen.getByText('Mis órdenes')).toBeTruthy();
        expect(screen.getByText('Mis solicitudes')).toBeTruthy();
        expect(screen.getByText('Cliente: ana')).toBeTruthy();
    });

    it('muestra el panel de administracion solo al administrador', () => {
        iniciarSesion('ADMIN', 'root');
        montar();
        expect(screen.getByText('Panel de administración')).toBeTruthy();
        expect(screen.getByText('Admin: root')).toBeTruthy();
        expect(screen.queryByText('Mis órdenes')).toBeNull();
    });

    it('muestra el panel del mecanico', () => {
        iniciarSesion('MECANICO', 'pedro');
        montar();
        expect(screen.getByText('Mi panel')).toBeTruthy();
        expect(screen.getByText('Mecánico: pedro')).toBeTruthy();
    });

    it('cerrar sesion elimina los datos guardados', () => {
        iniciarSesion('CLIENTE', 'ana');
        montar();
        fireEvent.click(screen.getByText('Cerrar sesión'));
        expect(localStorage.getItem('token')).toBeNull();
        expect(localStorage.getItem('rol')).toBeNull();
    });
});