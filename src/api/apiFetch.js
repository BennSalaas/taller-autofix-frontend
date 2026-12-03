const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiFetch(path, options = {}) {
    const token = localStorage.getItem('token');
    const isAuth = path.startsWith('/api/auth');

    const res = await fetch(API_URL + path, {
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
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }

    if (!res.ok) throw new Error(data?.message || `Error ${res.status}`);
    return data;
}