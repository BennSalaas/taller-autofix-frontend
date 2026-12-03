const BASE_URL = "http://localhost:8080/api";

export async function apiFetch(endpoint, options = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    if (!response.ok) {
        let errorMsg = `Error ${response.status}`;
        try {
            const data = await response.json();
            if (data?.mensaje) errorMsg = data.mensaje;
        } catch {
            // Sin cuerpo JSON
        }
        throw new Error(errorMsg);
    }

    if (response.status === 204) return null;
    return response.json();
}