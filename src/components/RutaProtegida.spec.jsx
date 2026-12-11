import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import RutaProtegida from './RutaProtegida';
import { iniciarSesion, limpiarSesion } from '../test/ayudas';

function montar(elementoProtegido) {
    return render(
        <MemoryRouter initialEntries={['/privada']}>
            <Routes>
                <Route path="/login" element={<div>Pantalla login</div>} />
                <Route path="/" element={<div>Pantalla inicio</div>} />
                <Route element={elementoProtegido}>
                    <Route path="/privada" element={<div>Contenido privado</div>} />
                </Route>
            </Routes>
        </MemoryRouter>
    );
}

describe('RutaProtegida', () => {
    beforeEach(limpiarSesion);
    afterEach(limpiarSesion);

    it('redirige al login cuando no hay token', () => {
        montar(<RutaProtegida />);
        expect(screen.getByText('Pantalla login')).toBeTruthy();
    });

    it('muestra el contenido cuando hay sesion y no se exige rol', () => {
        iniciarSesion('CLIENTE');
        montar(<RutaProtegida />);
        expect(screen.getByText('Contenido privado')).toBeTruthy();
    });

    it('permite el acceso cuando el rol coincide', () => {
        iniciarSesion('ADMIN');
        montar(<RutaProtegida rol="ADMIN" />);
        expect(screen.getByText('Contenido privado')).toBeTruthy();
    });

    it('redirige al inicio cuando el rol no coincide', () => {
        iniciarSesion('CLIENTE');
        montar(<RutaProtegida rol="ADMIN" />);
        expect(screen.getByText('Pantalla inicio')).toBeTruthy();
        expect(screen.queryByText('Contenido privado')).toBeNull();
    });

    it('acepta una lista de roles permitidos', () => {
        iniciarSesion('CLIENTE');
        montar(<RutaProtegida roles={['CLIENTE', 'ADMIN']} />);
        expect(screen.getByText('Contenido privado')).toBeTruthy();
    });
});