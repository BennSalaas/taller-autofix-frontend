export const HERO_IMG =
    'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1400&q=80';

const IMAGENES_REPUESTOS = [
    {
        claves: ['freno', 'pastilla', 'disco'],
        url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['aceite', 'lubricante', '5w'],
        url: 'https://images.unsplash.com/photo-1635784063388-1ff609731d7d?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['bateria', 'batería', '12v'],
        url: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['bujia', 'bujía', 'encendido', 'filtro'],
        url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['amortiguador', 'suspension', 'suspensión', 'embrague'],
        url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80',
    },
];

const DEFAULT_REPUESTO =
    'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=700&q=80';

const IMAGENES_SERVICIOS = [
    {
        claves: ['mantencion', 'mantención', 'aceite'],
        url: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['freno', 'pastilla', 'disco'],
        url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['diagnostico', 'diagnóstico', 'obd', 'escaneo'],
        url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80',
    },
    {
        claves: ['alineacion', 'alineación', 'balanceo'],
        url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=80',
    },
];

const DEFAULT_SERVICIO =
    'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=700&q=80';

export function obtenerImagenRepuesto(nombre = '') {
    const texto = nombre.toLowerCase();
    const match = IMAGENES_REPUESTOS.find((item) =>
        item.claves.some((clave) => texto.includes(clave))
    );
    return match ? match.url : DEFAULT_REPUESTO;
}

export function obtenerImagenServicio(nombre = '') {
    const texto = nombre.toLowerCase();
    const match = IMAGENES_SERVICIOS.find((item) =>
        item.claves.some((clave) => texto.includes(clave))
    );
    return match ? match.url : DEFAULT_SERVICIO;
}

// Fallback SVG elegante si falla la carga externa
export const FALLBACK_IMG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='300'><rect width='100%' height='100%' fill='%231e2533'/><text x='50%' y='50%' fill='%23f59e0b' font-family='sans-serif' font-size='22' font-weight='bold' text-anchor='middle' dominant-baseline='middle'>AUTOFIX TALLER</text></svg>";