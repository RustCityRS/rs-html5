import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 783 obf: bootstrap.du.h
let method_3985: (arg0: string) => string;
// 783 obf: bootstrap.du.g
let method_3986: (arg0: unknown) => number;

// 783 obf: bootstrap.du.n
const field_4293 = 'A'.charCodeAt(0);
// 783 obf: bootstrap.du.o
const field_4294 = 'Z'.charCodeAt(0);
// 783 obf: bootstrap.du.v
const field_4295 = 'a'.charCodeAt(0);
// 783 obf: bootstrap.du.x
const field_4296 = 'z'.charCodeAt(0);
// 783 obf: bootstrap.du.q
const field_4297 = '0'.charCodeAt(0);
// 783 obf: bootstrap.du.k
const field_4298 = '9'.charCodeAt(0);
// 783 obf: bootstrap.du.m
const field_4299 = {
    // 783 obf: bootstrap.du._ppw
    field_567: 1,
    // 783 obf: bootstrap.du._ppy
    field_568: 12,
    // 783 obf: bootstrap.du._ppz
    field_569: 20,
    // 783 obf: bootstrap.du._pqb
    field_570: {
        field_573: 0,
        field_571: 1
    }
};

// 783 obf: bootstrap.du.r
// 783 obf: bootstrap.du
export class StringTools {
    // 783 obf: bootstrap.du.y
    static #method_3987(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 783 obf: bootstrap.du._pqg
    static readonly field_566: { field_567: number; field_568: number; field_569: number; field_570: { field_571: number } } = field_4299;

    // 783 obf: bootstrap.du._pqi
    static readonly field_572: string = '<br>';

    // 783 obf: bootstrap.du._pqk
    static method_411(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 783 obf: bootstrap.du._pql
    static method_412(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_3987(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_3987(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_4299.field_567 || arg0.length > method_3986(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_3985(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 783 obf: bootstrap.du._pqm
    static method_413(arg0: string): string {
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

    // 783 obf: bootstrap.du._pqn
    static method_414(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_4299.field_570.field_571) {
            return (field_4299 as typeof field_4299 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_4299 as typeof field_4299 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 783 obf: bootstrap.du._pqp
    // 783 obf: bootstrap.du.f
    static method_415(arg0: number): boolean {
        return (arg0 >= field_4293 && arg0 <= field_4294) || (arg0 >= field_4295 && arg0 <= field_4296);
    }

    // 783 obf: bootstrap.du._pqq
    // 783 obf: bootstrap.du.e
    static method_416(arg0: number): boolean {
        return arg0 >= field_4297 && arg0 <= field_4298;
    }

    // 783 obf: bootstrap.du._pqr
    // 783 obf: bootstrap.du.d
    static method_417(arg0: number): boolean {
        return (
            (arg0 >= field_4297 && arg0 <= field_4298) ||
            (arg0 >= field_4293 && arg0 <= field_4294) ||
            (arg0 >= field_4295 && arg0 <= field_4296)
        );
    }

    // 783 obf: bootstrap.du._pqt
    // 783 obf: bootstrap.du.c
    static method_418(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 783 obf: bootstrap.du._pqu
    // 783 obf: bootstrap.du.b
    static method_419(arg0: number): boolean {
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

    // 783 obf: bootstrap.du._pqx
    // 783 obf: bootstrap.du.a
    static method_420(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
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

    // 783 obf: bootstrap.du._prb
    // 783 obf: bootstrap.du.u
    static method_421(arg0: Int64Parts): string {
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

    // 783 obf: bootstrap.du._prd
    // 783 obf: bootstrap.du.t
    static method_422(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 783 obf: bootstrap.du._pre
    static method_423(arg0: string, arg1: string): number {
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

    // 783 obf: bootstrap.du._prf
    static method_424(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 783 obf: bootstrap.du.h
method_3985 = StringTools.method_413;

// 783 obf: bootstrap.du.g
method_3986 = StringTools.method_414;
