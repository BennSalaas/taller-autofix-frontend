export async function apiFetch(path, options = {}) {
    const ruta = path.startsWith("/api/")
        ? path.replace("/api/", "/api/v1/")
        : `/api/v1${path.startsWith("/") ? path : `/${path}`}`;

    const isAuth = ruta.startsWith("/api/v1/auth");
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };

    if (!isAuth && token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(ruta, {
        ...options,
        headers,
    });

    return response;
}

export function iniciarAutoRefresh(intervaloMs = 7 * 60 * 60 * 1000) {
    return setInterval(async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await fetch("/api/v1/auth/refresh", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (res.ok) {
            const data = await res.json();
            if (data.token) {
                localStorage.setItem("token", data.token);
            }
        }
    }, intervaloMs);
}