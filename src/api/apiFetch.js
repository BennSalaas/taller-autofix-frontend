const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiFetch(path, options = {}) {
    // Acepta "/clientes" y "/api/clientes"
    const ruta = path.startsWith('/api/') ? path : `/api${path}`;
    const token = localStorage.getItem('token');
    const isAuth = ruta.startsWith('/api/auth');

    const res = await fetch(API_URL + ruta, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && !isAuth && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    });

    if (res.status === 401 && !isAuth) {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }

    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }

    if (!res.ok) throw new Error(data?.message || `Error ${res.status}`);
    return data;
}