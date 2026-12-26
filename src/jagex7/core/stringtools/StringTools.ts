import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 858 obf: bootstrap.bdv.j
let method_3246: (arg0: string) => string;
// 858 obf: bootstrap.bdv.i
let method_3247: (arg0: unknown) => number;

// 858 obf: bootstrap.bdv.m
const field_3256 = 'A'.charCodeAt(0);
// 858 obf: bootstrap.bdv.o
const field_3257 = 'Z'.charCodeAt(0);
// 858 obf: bootstrap.bdv.t
const field_3258 = 'a'.charCodeAt(0);
// 858 obf: bootstrap.bdv.u
const field_3259 = 'z'.charCodeAt(0);
// 858 obf: bootstrap.bdv.r
const field_3260 = '0'.charCodeAt(0);
// 858 obf: bootstrap.bdv.g
const field_3261 = '9'.charCodeAt(0);
// 858 obf: bootstrap.bdv.q
const field_3262 = {
    // 858 obf: bootstrap.bdv._qoy
    field_941: 1,
    // 858 obf: bootstrap.bdv._qpa
    field_942: 12,
    // 858 obf: bootstrap.bdv._qpb
    field_943: 20,
    // 858 obf: bootstrap.bdv._qpd
    Namespace: {
        RUNESCAPE: 0,
        TRANSFORMERS: 1
    }
};

// 858 obf: bootstrap.bdv.s
// 858 obf: bootstrap.bdv
export class StringTools {
    // 858 obf: bootstrap.bdv.z
    static #method_3248(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 858 obf: bootstrap.bdv._qph
    static readonly Namespacing: { field_941: number; field_942: number; field_943: number; Namespace: { TRANSFORMERS: number } } =
        field_3262;

    // 858 obf: bootstrap.bdv._qpj
    static readonly field_944: string = '<br>';

    // 858 obf: bootstrap.bdv._qpl
    static hash32(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 858 obf: bootstrap.bdv._qpm
    static toBaseDisplayName(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_3248(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_3248(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_3262.field_941 || arg0.length > method_3247(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_3246(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 858 obf: bootstrap.bdv._qpn
    static method_946(arg0: string): string {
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

    // 858 obf: bootstrap.bdv._qpp
    static method_947(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_3262.Namespace.TRANSFORMERS) {
            return (field_3262 as typeof field_3262 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_3262 as typeof field_3262 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 858 obf: bootstrap.bdv._qpr
    // 858 obf: bootstrap.bdv.h
    static method_948(arg0: number): boolean {
        return (arg0 >= field_3256 && arg0 <= field_3257) || (arg0 >= field_3258 && arg0 <= field_3259);
    }

    // 858 obf: bootstrap.bdv._qps
    // 858 obf: bootstrap.bdv.e
    static method_949(arg0: number): boolean {
        return arg0 >= field_3260 && arg0 <= field_3261;
    }

    // 858 obf: bootstrap.bdv._qpu
    // 858 obf: bootstrap.bdv.d
    static method_950(arg0: number): boolean {
        return (
            (arg0 >= field_3260 && arg0 <= field_3261) ||
            (arg0 >= field_3256 && arg0 <= field_3257) ||
            (arg0 >= field_3258 && arg0 <= field_3259)
        );
    }

    // 858 obf: bootstrap.bdv._qpw
    // 858 obf: bootstrap.bdv.c
    static method_951(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 858 obf: bootstrap.bdv._qpy
    // 858 obf: bootstrap.bdv.b
    static method_952(arg0: number): boolean {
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

    // 858 obf: bootstrap.bdv._qqc
    // 858 obf: bootstrap.bdv.a
    static method_953(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.EN.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.FR.id) {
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

    // 858 obf: bootstrap.bdv._qqe
    // 858 obf: bootstrap.bdv.y
    static method_954(arg0: Int64Parts): string {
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

    // 858 obf: bootstrap.bdv._qqg
    // 858 obf: bootstrap.bdv.x
    static method_955(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 858 obf: bootstrap.bdv._qqi
    static method_956(arg0: string, arg1: string): number {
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

    // 858 obf: bootstrap.bdv._qqk
    static method_957(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 858 obf: bootstrap.bdv.j
method_3246 = StringTools.method_946;

// 858 obf: bootstrap.bdv.i
method_3247 = StringTools.method_947;
