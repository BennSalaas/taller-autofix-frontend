const DOMINIOS_PERMITIDOS = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com'];

export function validarCorreo(correo) {
  if (!correo || correo.trim() === '') {
    return 'El correo es obligatorio';
  }
  if (correo.length > 100) {
    return 'El correo no puede superar los 100 caracteres';
  }
  const partes = correo.split('@');
  if (partes.length !== 2 || !partes[0] || !partes[1]) {
    return 'Solo se permiten correos de dominios válidos';
  }
  const dominio = partes[1].toLowerCase();
  if (!DOMINIOS_PERMITIDOS.includes(dominio)) {
    return 'Solo se permiten correos de dominios válidos';
  }
  return '';
}

function calcularDigitoVerificador(cuerpo) {
  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = 11 - (suma % 11);
  if (resto === 11) return '0';
  if (resto === 10) return 'K';
  return String(resto);
}

export function validarRun(run) {
  if (!run || String(run).trim() === '') {
    return 'El RUN es obligatorio';
  }
  const valor = String(run).trim().toUpperCase();
  if (/[.\-]/.test(valor)) {
    return 'Ingrese el RUN sin puntos ni guion';
  }
  if (!/^[0-9]{6,8}[0-9K]$/.test(valor) || valor.length < 7 || valor.length > 9) {
    return 'El RUN debe tener entre 7 y 9 caracteres';
  }

  const cuerpo = valor.slice(0, -1);
  const dvIngresado = valor.slice(-1);
  const dvEsperado = calcularDigitoVerificador(cuerpo);

  if (dvIngresado !== dvEsperado) {
    return 'El RUN no es válido';
  }
  return '';
}

export function validarPassword(password) {
  if (!password || password.trim() === '') {
    return 'La contraseña es obligatoria';
  }
  if (password.length < 4 || password.length > 10) {
    return 'La contraseña debe tener entre 4 y 10 caracteres';
  }
  return '';
}

export function validarTextoRequerido(texto, max = 100, etiqueta = 'Este campo') {
  if (!texto || String(texto).trim() === '') {
    return `${etiqueta} es obligatorio`;
  }
  if (String(texto).length > max) {
    return `${etiqueta} no puede superar los ${max} caracteres`;
  }
  return '';
}

export function validarUsuario(usuario) {
  if (!usuario || usuario.trim() === '') return 'El usuario es obligatorio';
  if (usuario.length < 3 || usuario.length > 30) return 'El usuario debe tener entre 3 y 30 caracteres';
  return '';
}
