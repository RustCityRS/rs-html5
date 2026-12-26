import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 789 obf: bootstrap.un.v
let method_4398: (arg0: string) => string;
// 789 obf: bootstrap.un.u
let method_4399: (arg0: unknown) => number;

// 789 obf: bootstrap.un.g
const field_4966 = 'A'.charCodeAt(0);
// 789 obf: bootstrap.un.h
const field_4967 = 'Z'.charCodeAt(0);
// 789 obf: bootstrap.un.o
const field_4968 = 'a'.charCodeAt(0);
// 789 obf: bootstrap.un.r
const field_4969 = 'z'.charCodeAt(0);
// 789 obf: bootstrap.un.j
const field_4970 = '0'.charCodeAt(0);
// 789 obf: bootstrap.un.c
const field_4971 = '9'.charCodeAt(0);
// 789 obf: bootstrap.un.b
const field_4972 = {
    // 789 obf: bootstrap.un._pya
    field_1226: 1,
    // 789 obf: bootstrap.un._pyc
    field_1227: 12,
    // 789 obf: bootstrap.un._pyd
    field_1228: 20,
    // 789 obf: bootstrap.un._pye
    field_1229: {
        field_1232: 0,
        field_1230: 1
    }
};

// 789 obf: bootstrap.un.k
// 789 obf: bootstrap.un
export class StringTools {
    // 789 obf: bootstrap.un.x
    static #method_4400(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 789 obf: bootstrap.un._pyi
    static readonly field_1225: { field_1226: number; field_1227: number; field_1228: number; field_1229: { field_1230: number } } =
        field_4972;

    // 789 obf: bootstrap.un._pyj
    static readonly field_1231: string = '<br>';

    // 789 obf: bootstrap.un._pyk
    static method_1137(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 789 obf: bootstrap.un._pym
    static method_1138(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_4400(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_4400(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_4972.field_1226 || arg0.length > method_4399(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4398(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 789 obf: bootstrap.un._pyn
    static method_1139(arg0: string): string {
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

    // 789 obf: bootstrap.un._pyp
    static method_1140(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_4972.field_1229.field_1230) {
            return (field_4972 as typeof field_4972 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_4972 as typeof field_4972 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 789 obf: bootstrap.un._pyr
    // 789 obf: bootstrap.un.t
    static method_1141(arg0: number): boolean {
        return (arg0 >= field_4966 && arg0 <= field_4967) || (arg0 >= field_4968 && arg0 <= field_4969);
    }

    // 789 obf: bootstrap.un._pys
    // 789 obf: bootstrap.un.s
    static method_1142(arg0: number): boolean {
        return arg0 >= field_4970 && arg0 <= field_4971;
    }

    // 789 obf: bootstrap.un._pyt
    // 789 obf: bootstrap.un.q
    static method_1143(arg0: number): boolean {
        return (
            (arg0 >= field_4970 && arg0 <= field_4971) ||
            (arg0 >= field_4966 && arg0 <= field_4967) ||
            (arg0 >= field_4968 && arg0 <= field_4969)
        );
    }

    // 789 obf: bootstrap.un._pyv
    // 789 obf: bootstrap.un.n
    static method_1144(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 789 obf: bootstrap.un._pyw
    // 789 obf: bootstrap.un.m
    static method_1145(arg0: number): boolean {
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

    // 789 obf: bootstrap.un._pza
    // 789 obf: bootstrap.un.i
    static method_1146(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_1176.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_1179.id) {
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

    // 789 obf: bootstrap.un._pze
    // 789 obf: bootstrap.un.f
    static method_1147(arg0: Int64Parts): string {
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

    // 789 obf: bootstrap.un._pzf
    // 789 obf: bootstrap.un.e
    static method_1148(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 789 obf: bootstrap.un._pzg
    static method_1149(arg0: string, arg1: string): number {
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

    // 789 obf: bootstrap.un._pzi
    static method_1150(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 789 obf: bootstrap.un.v
method_4398 = StringTools.method_1139;

// 789 obf: bootstrap.un.u
method_4399 = StringTools.method_1140;
