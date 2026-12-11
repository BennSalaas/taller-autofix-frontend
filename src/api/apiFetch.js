const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiFetch(path, options = {}) {
    const ruta = path.startsWith('/api/')
        ? path.replace('/api/', '/api/v1/')
        : `/api/v1${path.startsWith('/') ? path : `/${path}`}`;
    const token = localStorage.getItem('token');
    const isAuth = ruta.startsWith('/api/v1/auth');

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

export function iniciarAutoRefresh(intervaloMs = 7 * 60 * 60 * 1000) {
    return setInterval(async () => {
        const token = localStorage.getItem('token');
        if (!token) return;
        try {
            const res = await fetch(`${API_URL}/api/v1/auth/refresh`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                if (data.token) localStorage.setItem('token', data.token);
            }
        } catch {
            return;
        }
    }, intervaloMs);
}