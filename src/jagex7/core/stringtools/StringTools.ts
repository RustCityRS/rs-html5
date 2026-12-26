import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 855 obf: bootstrap.byb.r
let method_4536: (arg0: string) => string;
// 855 obf: bootstrap.byb.q
let method_4537: (arg0: unknown) => number;

// 855 obf: bootstrap.byb.i
const field_5293 = 'A'.charCodeAt(0);
// 855 obf: bootstrap.byb.j
const field_5294 = 'Z'.charCodeAt(0);
// 855 obf: bootstrap.byb.x
const field_5295 = 'a'.charCodeAt(0);
// 855 obf: bootstrap.byb.y
const field_5296 = 'z'.charCodeAt(0);
// 855 obf: bootstrap.byb.n
const field_5297 = '0'.charCodeAt(0);
// 855 obf: bootstrap.byb.e
const field_5298 = '9'.charCodeAt(0);
// 855 obf: bootstrap.byb.v
const field_5299 = {
    // 855 obf: bootstrap.byb._qqc
    field_1704: 1,
    // 855 obf: bootstrap.byb._qqe
    field_1705: 12,
    // 855 obf: bootstrap.byb._qqg
    field_1706: 20,
    // 855 obf: bootstrap.byb._qqi
    field_1707: {
        field_1710: 0,
        field_1708: 1
    }
};

// 855 obf: bootstrap.byb.t
// 855 obf: bootstrap.byb
export class StringTools {
    // 855 obf: bootstrap.byb.z
    static #method_4538(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 855 obf: bootstrap.byb._qqn
    static readonly field_1703: { field_1704: number; field_1705: number; field_1706: number; field_1707: { field_1708: number } } =
        field_5299;

    // 855 obf: bootstrap.byb._qqo
    static readonly field_1709: string = '<br>';

    // 855 obf: bootstrap.byb._qqq
    static method_1514(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 855 obf: bootstrap.byb._qqs
    static method_1515(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_4538(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_4538(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_5299.field_1704 || arg0.length > method_4537(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4536(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 855 obf: bootstrap.byb._qqt
    static method_1516(arg0: string): string {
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

    // 855 obf: bootstrap.byb._qqv
    static method_1517(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_5299.field_1707.field_1708) {
            return (field_5299 as typeof field_5299 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_5299 as typeof field_5299 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 855 obf: bootstrap.byb._qqw
    // 855 obf: bootstrap.byb.o
    static method_1518(arg0: number): boolean {
        return (arg0 >= field_5293 && arg0 <= field_5294) || (arg0 >= field_5295 && arg0 <= field_5296);
    }

    // 855 obf: bootstrap.byb._qqy
    // 855 obf: bootstrap.byb.m
    static method_1519(arg0: number): boolean {
        return arg0 >= field_5297 && arg0 <= field_5298;
    }

    // 855 obf: bootstrap.byb._qqz
    // 855 obf: bootstrap.byb.k
    static method_1520(arg0: number): boolean {
        return (
            (arg0 >= field_5297 && arg0 <= field_5298) ||
            (arg0 >= field_5293 && arg0 <= field_5294) ||
            (arg0 >= field_5295 && arg0 <= field_5296)
        );
    }

    // 855 obf: bootstrap.byb._qra
    // 855 obf: bootstrap.byb.h
    static method_1521(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 855 obf: bootstrap.byb._qrb
    // 855 obf: bootstrap.byb.g
    static method_1522(arg0: number): boolean {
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

    // 855 obf: bootstrap.byb._qre
    // 855 obf: bootstrap.byb.d
    static method_1523(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_1124.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_1126.id) {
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

    // 855 obf: bootstrap.byb._qrg
    // 855 obf: bootstrap.byb.c
    static method_1524(arg0: Int64Parts): string {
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

    // 855 obf: bootstrap.byb._qri
    // 855 obf: bootstrap.byb.b
    static method_1525(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 855 obf: bootstrap.byb._qrj
    static method_1526(arg0: string, arg1: string): number {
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

    // 855 obf: bootstrap.byb._qrk
    static method_1527(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 855 obf: bootstrap.byb.r
method_4536 = StringTools.method_1516;

// 855 obf: bootstrap.byb.q
method_4537 = StringTools.method_1517;
