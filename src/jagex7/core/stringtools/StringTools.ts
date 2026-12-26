import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 831 obf: bootstrap.bfi.r
let method_4032: (arg0: string) => string;
// 831 obf: bootstrap.bfi.q
let method_4033: (arg0: unknown) => number;

// 831 obf: bootstrap.bfi.j
const field_4384 = 'A'.charCodeAt(0);
// 831 obf: bootstrap.bfi.k
const field_4385 = 'Z'.charCodeAt(0);
// 831 obf: bootstrap.bfi.v
const field_4386 = 'a'.charCodeAt(0);
// 831 obf: bootstrap.bfi.x
const field_4387 = 'z'.charCodeAt(0);
// 831 obf: bootstrap.bfi.o
const field_4388 = '0'.charCodeAt(0);
// 831 obf: bootstrap.bfi.e
const field_4389 = '9'.charCodeAt(0);
// 831 obf: bootstrap.bfi.y
const field_4390 = {
    // 831 obf: bootstrap.bfi._qoq
    field_379: 1,
    // 831 obf: bootstrap.bfi._qor
    field_380: 12,
    // 831 obf: bootstrap.bfi._qos
    field_381: 20,
    // 831 obf: bootstrap.bfi._qou
    field_382: {
        field_385: 0,
        field_383: 1
    }
};

// 831 obf: bootstrap.bfi.u
// 831 obf: bootstrap.bfi
export class StringTools {
    // 831 obf: bootstrap.bfi.z
    static #method_4034(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 831 obf: bootstrap.bfi._qoy
    static readonly field_378: { field_379: number; field_380: number; field_381: number; field_382: { field_383: number } } = field_4390;

    // 831 obf: bootstrap.bfi._qpa
    static readonly field_384: string = '<br>';

    // 831 obf: bootstrap.bfi._qpc
    static method_44(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 831 obf: bootstrap.bfi._qpd
    static method_45(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_4034(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_4034(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_4390.field_379 || arg0.length > method_4033(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4032(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 831 obf: bootstrap.bfi._qpe
    static method_46(arg0: string): string {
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

    // 831 obf: bootstrap.bfi._qpg
    static method_47(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_4390.field_382.field_383) {
            return (field_4390 as typeof field_4390 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_4390 as typeof field_4390 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 831 obf: bootstrap.bfi._qpi
    // 831 obf: bootstrap.bfi.n
    static method_48(arg0: number): boolean {
        return (arg0 >= field_4384 && arg0 <= field_4385) || (arg0 >= field_4386 && arg0 <= field_4387);
    }

    // 831 obf: bootstrap.bfi._qpk
    // 831 obf: bootstrap.bfi.m
    static method_49(arg0: number): boolean {
        return arg0 >= field_4388 && arg0 <= field_4389;
    }

    // 831 obf: bootstrap.bfi._qpm
    // 831 obf: bootstrap.bfi.i
    static method_50(arg0: number): boolean {
        return (
            (arg0 >= field_4388 && arg0 <= field_4389) ||
            (arg0 >= field_4384 && arg0 <= field_4385) ||
            (arg0 >= field_4386 && arg0 <= field_4387)
        );
    }

    // 831 obf: bootstrap.bfi._qpn
    // 831 obf: bootstrap.bfi.h
    static method_51(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 831 obf: bootstrap.bfi._qpo
    // 831 obf: bootstrap.bfi.g
    static method_52(arg0: number): boolean {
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

    // 831 obf: bootstrap.bfi._qps
    // 831 obf: bootstrap.bfi.d
    static method_53(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_370.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_373.id) {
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

    // 831 obf: bootstrap.bfi._qpv
    // 831 obf: bootstrap.bfi.c
    static method_54(arg0: Int64Parts): string {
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

    // 831 obf: bootstrap.bfi._qpw
    // 831 obf: bootstrap.bfi.b
    static method_55(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 831 obf: bootstrap.bfi._qpy
    static method_56(arg0: string, arg1: string): number {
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

    // 831 obf: bootstrap.bfi._qqa
    static method_57(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 831 obf: bootstrap.bfi.r
method_4032 = StringTools.method_46;

// 831 obf: bootstrap.bfi.q
method_4033 = StringTools.method_47;
