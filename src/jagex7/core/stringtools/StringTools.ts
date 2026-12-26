import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 780 obf: bootstrap.kh.f
let method_4118: (arg0: string) => string;
// 780 obf: bootstrap.kh.e
let method_4119: (arg0: unknown) => number;

// 780 obf: bootstrap.kh.k
const field_4446 = 'A'.charCodeAt(0);
// 780 obf: bootstrap.kh.m
const field_4447 = 'Z'.charCodeAt(0);
// 780 obf: bootstrap.kh.t
const field_4448 = 'a'.charCodeAt(0);
// 780 obf: bootstrap.kh.u
const field_4449 = 'z'.charCodeAt(0);
// 780 obf: bootstrap.kh.n
const field_4450 = '0'.charCodeAt(0);
// 780 obf: bootstrap.kh.i
const field_4451 = '9'.charCodeAt(0);
// 780 obf: bootstrap.kh.j
const field_4452 = {
    // 780 obf: bootstrap.kh._ppv
    field_701: 1,
    // 780 obf: bootstrap.kh._ppx
    field_702: 12,
    // 780 obf: bootstrap.kh._ppz
    field_703: 20,
    // 780 obf: bootstrap.kh._pqb
    field_704: {
        field_707: 0,
        field_705: 1
    }
};

// 780 obf: bootstrap.kh.p
// 780 obf: bootstrap.kh
export class StringTools_ {
    // 780 obf: bootstrap.kh.v
    static #method_4120(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 780 obf: bootstrap.kh._pqg
    static readonly field_700: { field_701: number; field_702: number; field_703: number; field_704: { field_705: number } } = field_4452;

    // 780 obf: bootstrap.kh._pqi
    static readonly field_706: string = '<br>';

    // 780 obf: bootstrap.kh._pqj
    static method_475(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 780 obf: bootstrap.kh._pql
    static method_476(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools_.#method_4120(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools_.#method_4120(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_4452.field_701 || arg0.length > method_4119(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4118(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 780 obf: bootstrap.kh._pqn
    static method_477(arg0: string): string {
        if (arg0 === ' ' || arg0 === '\xA0' || arg0 === '_' || arg0 === '-') {
            return '_';
        } else if (arg0 === '[' || arg0 === ']' || arg0 === '#') {
            return arg0;
        } else if (arg0 === 'à' || arg0 === 'á' || arg0 === 'â' || arg0 === 'ä' || arg0 === 'ã' || arg0 === 'À' || arg0 === 'Á' || arg0 === 'Â' || arg0 === 'Ä' || arg0 === 'Ã') {
            return 'a';
        } else if (arg0 === 'è' || arg0 === 'é' || arg0 === 'ê' || arg0 === 'ë' || arg0 === 'È' || arg0 === 'É' || arg0 === 'Ê' || arg0 === 'Ë') {
            return 'e';
        } else if (arg0 === 'í' || arg0 === 'î' || arg0 === 'ï' || arg0 === 'Í' || arg0 === 'Î' || arg0 === 'Ï') {
            return 'i';
        } else if (arg0 === 'ò' || arg0 === 'ó' || arg0 === 'ô' || arg0 === 'ö' || arg0 === 'õ' || arg0 === 'Ò' || arg0 === 'Ó' || arg0 === 'Ô' || arg0 === 'Ö' || arg0 === 'Õ') {
            return 'o';
        } else if (arg0 === 'ù' || arg0 === 'ú' || arg0 === 'û' || arg0 === 'ü' || arg0 === 'Ù' || arg0 === 'Ú' || arg0 === 'Û' || arg0 === 'Ü') {
            return 'u';
        } else if (arg0 === 'ç' || arg0 === 'Ç') {
            return 'c';
        } else if (arg0 === 'ÿ' || arg0 === 'Ÿ') {
            return 'y';
        } else if (arg0 === 'ñ' || arg0 === 'Ñ') {
            return 'n';
        } else if (arg0 === 'ß') {
            return 'b';
        } else {
            return arg0;
        }
    }

    // 780 obf: bootstrap.kh._pqp
    static method_478(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_4452.field_704.field_705) {
            return (field_4452 as typeof field_4452 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_4452 as typeof field_4452 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 780 obf: bootstrap.kh._pqr
    // 780 obf: bootstrap.kh.d
    static method_479(arg0: number): boolean {
        return (arg0 >= field_4446 && arg0 <= field_4447) || (arg0 >= field_4448 && arg0 <= field_4449);
    }

    // 780 obf: bootstrap.kh._pqt
    // 780 obf: bootstrap.kh.c
    static method_480(arg0: number): boolean {
        return arg0 >= field_4450 && arg0 <= field_4451;
    }

    // 780 obf: bootstrap.kh._pqu
    // 780 obf: bootstrap.kh.b
    static method_481(arg0: number): boolean {
        return (
            (arg0 >= field_4450 && arg0 <= field_4451) ||
            (arg0 >= field_4446 && arg0 <= field_4447) ||
            (arg0 >= field_4448 && arg0 <= field_4449)
        );
    }

    // 780 obf: bootstrap.kh._pqw
    // 780 obf: bootstrap.kh.a
    static method_482(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 780 obf: bootstrap.kh._pqy
    // 780 obf: bootstrap.kh.x
    static method_483(arg0: number): boolean {
        if (arg0 >= 32 && arg0 <= 126) {
            return true;
        }
        if (arg0 >= 160 && arg0 <= 255) {
            return true;
        }
        if (arg0 === '€'.charCodeAt(0) || arg0 === 'Œ'.charCodeAt(0) || arg0 === '—'.charCodeAt(0) || arg0 === 'œ'.charCodeAt(0) || arg0 === 'Ÿ'.charCodeAt(0)) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.kh._prb
    // 780 obf: bootstrap.kh.s
    static method_484(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_557.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_561.id) {
            var3 = '\xA0';
        }
        if (arg1 > 0) {
            const var4 = Math.pow(10, arg1);
            var1 = var2 + (arg0 % var4);
            arg0 = Math.floor(arg0 / var4);
        }
        while (arg0 > 1e3) {
            var1 = (arg0 % 1e3) + var1;
            if (arg0 % 1e3 < 10) {
                var1 = '00' + var1;
            } else if (arg0 % 1e3 < 100) {
                var1 = '0' + var1;
            }

            var1 = var3 + var1;
            arg0 = Math.floor(arg0 / 1e3);
        }
        return (var1 = arg0 + var1);
    }

    // 780 obf: bootstrap.kh._pre
    // 780 obf: bootstrap.kh.r
    static method_485(arg0: Int64Parts): string {
        if (arg0.high === undefined || arg0.low === undefined) {
            throw new Error();
        }
        let var1 = arg0.high;
        let var2 = arg0.low;
        let var3 = '';
        while (var1 !== 0 || var2 !== 0) {
            const var4 = (var1 % 36) * Math.pow(2, 32) + var2;
            var1 = Math.floor(var1 / 36);
            var2 = Math.floor(var4 / 36);
            var3 = (var4 % 36).toString(36) + var3;
        }
        return var3;
    }

    // 780 obf: bootstrap.kh._prf
    // 780 obf: bootstrap.kh.q
    static method_486(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 780 obf: bootstrap.kh._prh
    static method_487(arg0: string, arg1: string): number {
        const var1 = arg0.length;
        const var2 = arg1.length;
        if (var1 === 0) {
            return var2;
        }
        if (var2 === 0) {
            return var1;
        }
        let var3 = Array<number>(var1 + 1);
        let var4 = Array<number>(var1 + 1);
        for (let var5 = 0; var5 <= var1; var5++) {
            var3[var5] = var5;
        }
        for (let var6 = 1; var6 <= var2; var6++) {
            var4[0] = var6;
            const var7 = arg1.charCodeAt(var6 - 1);
            for (let var8 = 1; var8 <= var1; var8++) {
                var4[var8] = Math.min(
                    Math.min(var4[var8 - 1] + 1, var3[var8] + 1),
                    var3[var8 - 1] + (arg0.charCodeAt(var8 - 1) === var7 ? 0 : 1)
                );
            }
            const var9 = var3;
            var3 = var4;
            var4 = var9;
        }
        return var3[var1];
    }

    // 780 obf: bootstrap.kh._prj
    static method_488(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 780 obf: bootstrap.kh.f
method_4118 = StringTools_.method_477;

// 780 obf: bootstrap.kh.e
method_4119 = StringTools_.method_478;
