import { waitFor } from '@testing-library/react';

export function esperar(condicion) {
    return waitFor(() => {
        if (!condicion()) throw new Error('La condicion aun no se cumple');
    });
}

export function respuestaJson(datos, status = 200) {
    return Promise.resolve(new Response(JSON.stringify(datos), { status }));
}

export function limpiarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('rol');
}

export function iniciarSesion(rol, username = 'usuario') {
    localStorage.setItem('token', 'token-de-prueba');
    localStorage.setItem('username', username);
    localStorage.setItem('rol', rol);
}