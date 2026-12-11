import { validarCorreo, validarRun, validarPassword, validarTextoRequerido } from './validaciones';

describe('validarCorreo', () => {
    it('acepta dominios permitidos', () => {
        expect(validarCorreo('ana@duoc.cl')).toBe('');
        expect(validarCorreo('ana@profesor.duoc.cl')).toBe('');
        expect(validarCorreo('ana@gmail.com')).toBe('');
    });

    it('rechaza dominios no permitidos', () => {
        expect(validarCorreo('ana@hotmail.com')).toContain('Solo se permiten');
    });

    it('rechaza correos vacios', () => {
        expect(validarCorreo('')).toBe('El correo es obligatorio');
    });

    it('rechaza correos de mas de 100 caracteres', () => {
        expect(validarCorreo('a'.repeat(95) + '@duoc.cl')).toContain('100 caracteres');
    });
});

describe('validarRun', () => {
    it('acepta un RUN con digito verificador correcto', () => {
        expect(validarRun('111111111')).toBe('');
        expect(validarRun('123456785')).toBe('');
        expect(validarRun('10000013K')).toBe('');
    });

    it('rechaza un digito verificador incorrecto', () => {
        expect(validarRun('123456781')).toBe('El RUN no es válido');
    });

    it('rechaza puntos y guion', () => {
        expect(validarRun('19.011.022-K')).toContain('sin puntos ni guion');
    });

    it('rechaza RUN demasiado corto', () => {
        expect(validarRun('12345')).toContain('entre 7 y 9');
    });

    it('rechaza RUN vacio', () => {
        expect(validarRun('')).toBe('El RUN es obligatorio');
    });
});

describe('validarPassword', () => {
    it('exige entre 4 y 10 caracteres', () => {
        expect(validarPassword('abc')).toContain('entre 4 y 10');
        expect(validarPassword('abcdefghijk')).toContain('entre 4 y 10');
        expect(validarPassword('abcd')).toBe('');
        expect(validarPassword('abcdefghij')).toBe('');
    });

    it('rechaza contraseña vacia', () => {
        expect(validarPassword('')).toBe('La contraseña es obligatoria');
    });
});

describe('validarTextoRequerido', () => {
    it('rechaza textos vacios o con solo espacios', () => {
        expect(validarTextoRequerido('   ', 50, 'El nombre')).toBe('El nombre es obligatorio');
    });

    it('rechaza textos que superan el maximo', () => {
        expect(validarTextoRequerido('x'.repeat(51), 50, 'El nombre')).toContain('50 caracteres');
    });

    it('acepta textos validos', () => {
        expect(validarTextoRequerido('Juan', 50)).toBe('');
    });
});