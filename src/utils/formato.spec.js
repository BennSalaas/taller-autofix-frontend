import { clp } from './formato';

describe('clp', () => {
    it('antepone el signo peso y separa los miles con punto', () => {
        expect(clp(15000)).toBe('$15.000');
    });

    it('devuelve $0 cuando el valor es nulo o indefinido', () => {
        expect(clp(null)).toBe('$0');
        expect(clp(undefined)).toBe('$0');
    });

    it('acepta numeros en formato texto', () => {
        expect(clp('2500')).toBe('$2.500');
    });
});