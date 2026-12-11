import { validarCorreo, validarRun, validarPassword } from '../utils/validaciones';

const [errores, setErrores] = useState({});

const validadores = { correo: validarCorreo, run: validarRun, password: validarPassword };

const cambiar = (campo) => (e) => {
    const valor = e.target.value;
    setForm({ ...form, [campo]: valor });
    if (validadores[campo]) {
        setErrores((prev) => ({ ...prev, [campo]: validadores[campo](valor) }));
    }
};

const submit = (e) => {
    e.preventDefault();
    const nuevos = {
        correo: validarCorreo(form.correo),
        run: validarRun(form.run),
        password: validarPassword(form.password),
    };
    setErrores(nuevos);
    if (Object.values(nuevos).some(Boolean)) return;   // no envía si hay errores
    // ...tu fetch actual
};

const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

export function validarCorreo(correo) {
    const valor = (correo || '').trim().toLowerCase();
    if (!valor) return 'El correo es obligatorio';
    if (valor.length > 100) return 'El correo no puede superar los 100 caracteres';
    if (!DOMINIOS_PERMITIDOS.some((d) => valor.endsWith(d))) {
        return 'Solo se permiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com';
    }
    return '';
}

export function validarRun(run) {
    const valor = (run || '').trim().toUpperCase();
    if (!valor) return 'El RUN es obligatorio';
    if (!/^\d{7,8}[0-9K]$/.test(valor)) return 'El RUN debe tener entre 7 y 9 caracteres, sin puntos ni guion';
    const cuerpo = valor.slice(0, -1);
    const dv = valor.slice(-1);
    let suma = 0;
    let factor = 2;
    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += Number(cuerpo[i]) * factor;
        factor = factor === 7 ? 2 : factor + 1;
    }
    const resto = 11 - (suma % 11);
    const esperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
    return esperado === dv ? '' : 'El RUN no es válido';
}

export function validarPassword(password) {
    const valor = password || '';
    if (!valor) return 'La contraseña es obligatoria';
    if (valor.length < 4 || valor.length > 10) return 'La contraseña debe tener entre 4 y 10 caracteres';
    return '';
}

export function validarTextoRequerido(texto, max, etiqueta = 'El campo') {
    const valor = (texto || '').trim();
    if (!valor) return `${etiqueta} es obligatorio`;
    if (valor.length > max) return `${etiqueta} no puede superar los ${max} caracteres`;
    return '';
}