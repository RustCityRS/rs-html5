import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 854 obf: bootstrap.bxq.q
let method_4344: (arg0: string) => string;
// 854 obf: bootstrap.bxq.o
let method_4345: (arg0: unknown) => number;

// 854 obf: bootstrap.bxq.m
const field_4860 = 'A'.charCodeAt(0);
// 854 obf: bootstrap.bxq.n
const field_4861 = 'Z'.charCodeAt(0);
// 854 obf: bootstrap.bxq.x
const field_4862 = 'a'.charCodeAt(0);
// 854 obf: bootstrap.bxq.y
const field_4863 = 'z'.charCodeAt(0);
// 854 obf: bootstrap.bxq.s
const field_4864 = '0'.charCodeAt(0);
// 854 obf: bootstrap.bxq.i
const field_4865 = '9'.charCodeAt(0);
// 854 obf: bootstrap.bxq.u
const field_4866 = {
    // 854 obf: bootstrap.bxq._qqj
    field_1074: 1,
    // 854 obf: bootstrap.bxq._qqk
    field_1075: 12,
    // 854 obf: bootstrap.bxq._qqm
    field_1076: 20,
    // 854 obf: bootstrap.bxq._qqn
    field_1077: {
        field_1080: 0,
        field_1078: 1
    }
};

// 854 obf: bootstrap.bxq.v
// 854 obf: bootstrap.bxq
export class StringTools {
    // 854 obf: bootstrap.bxq.z
    static #method_4346(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 854 obf: bootstrap.bxq._qqs
    static readonly field_1073: { field_1074: number; field_1075: number; field_1076: number; field_1077: { field_1078: number } } =
        field_4866;

    // 854 obf: bootstrap.bxq._qqu
    static readonly field_1079: string = '<br>';

    // 854 obf: bootstrap.bxq._qqv
    static method_991(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 854 obf: bootstrap.bxq._qqx
    static method_992(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_4346(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_4346(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_4866.field_1074 || arg0.length > method_4345(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4344(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 854 obf: bootstrap.bxq._qqy
    static method_993(arg0: string): string {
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

    // 854 obf: bootstrap.bxq._qqz
    static method_994(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_4866.field_1077.field_1078) {
            return (field_4866 as typeof field_4866 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_4866 as typeof field_4866 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 854 obf: bootstrap.bxq._qrb
    // 854 obf: bootstrap.bxq.k
    static method_995(arg0: number): boolean {
        return (arg0 >= field_4860 && arg0 <= field_4861) || (arg0 >= field_4862 && arg0 <= field_4863);
    }

    // 854 obf: bootstrap.bxq._qrc
    // 854 obf: bootstrap.bxq.j
    static method_996(arg0: number): boolean {
        return arg0 >= field_4864 && arg0 <= field_4865;
    }

    // 854 obf: bootstrap.bxq._qrd
    // 854 obf: bootstrap.bxq.h
    static method_997(arg0: number): boolean {
        return (
            (arg0 >= field_4864 && arg0 <= field_4865) ||
            (arg0 >= field_4860 && arg0 <= field_4861) ||
            (arg0 >= field_4862 && arg0 <= field_4863)
        );
    }

    // 854 obf: bootstrap.bxq._qre
    // 854 obf: bootstrap.bxq.g
    static method_998(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 854 obf: bootstrap.bxq._qrg
    // 854 obf: bootstrap.bxq.e
    static method_999(arg0: number): boolean {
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

    // 854 obf: bootstrap.bxq._qri
    // 854 obf: bootstrap.bxq.d
    static method_1000(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_1065.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_1068.id) {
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

    // 854 obf: bootstrap.bxq._qrk
    // 854 obf: bootstrap.bxq.c
    static method_1001(arg0: Int64Parts): string {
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

    // 854 obf: bootstrap.bxq._qrm
    // 854 obf: bootstrap.bxq.b
    static method_1002(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 854 obf: bootstrap.bxq._qrn
    static method_1003(arg0: string, arg1: string): number {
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

    // 854 obf: bootstrap.bxq._qrp
    static method_1004(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 854 obf: bootstrap.bxq.q
method_4344 = StringTools.method_993;

// 854 obf: bootstrap.bxq.o
method_4345 = StringTools.method_994;
