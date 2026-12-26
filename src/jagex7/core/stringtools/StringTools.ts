import type { Int64Parts } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

// 822 obf: bootstrap.xh.r
let method_4598: (arg0: string) => string;
// 822 obf: bootstrap.xh.o
let method_4599: (arg0: unknown) => number;

// 822 obf: bootstrap.xh.i
const field_5299 = 'A'.charCodeAt(0);
// 822 obf: bootstrap.xh.k
const field_5300 = 'Z'.charCodeAt(0);
// 822 obf: bootstrap.xh.x
const field_5301 = 'a'.charCodeAt(0);
// 822 obf: bootstrap.xh.y
const field_5302 = 'z'.charCodeAt(0);
// 822 obf: bootstrap.xh.q
const field_5303 = '0'.charCodeAt(0);
// 822 obf: bootstrap.xh.g
const field_5304 = '9'.charCodeAt(0);
// 822 obf: bootstrap.xh.v
const field_5305 = {
    // 822 obf: bootstrap.xh._qhc
    field_1388: 1,
    // 822 obf: bootstrap.xh._qhe
    field_1389: 12,
    // 822 obf: bootstrap.xh._qhg
    field_1390: 20,
    // 822 obf: bootstrap.xh._qhi
    field_1391: {
        field_1394: 0,
        field_1392: 1
    }
};

// 822 obf: bootstrap.xh.u
// 822 obf: bootstrap.xh
export class StringTools {
    // 822 obf: bootstrap.xh.z
    static #method_4600(arg0: string): boolean {
        return arg0 === '\xA0' || arg0 === ' ' || arg0 === '_' || arg0 === '-';
    }

    private constructor() {}

    // 822 obf: bootstrap.xh._qhl
    static readonly field_1387: { field_1388: number; field_1389: number; field_1390: number; field_1391: { field_1392: number } } =
        field_5305;

    // 822 obf: bootstrap.xh._qhn
    static readonly field_1393: string = '<br>';

    // 822 obf: bootstrap.xh._qho
    static method_1428(arg0: string): number {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; var3++) {
            var2 = (var2 << 5) - var2 + arg0.charCodeAt(var3);
            var2 &= 0xffffffff;
        }
        return var2;
    }

    // 822 obf: bootstrap.xh._qhq
    static method_1429(arg0?: string, arg1?: unknown): string | undefined {
        if (arg0 === undefined) {
            return undefined;
        }
        let var1 = 0;
        let var2 = arg0.length;
        while (var1 < var2 && StringTools.#method_4600(arg0.charAt(var1))) {
            var1++;
        }
        while (var2 > var1 && StringTools.#method_4600(arg0.charAt(var2 - 1))) {
            var2--;
        }
        arg0 = arg0.slice(var1, var2);
        if (arg0.length < field_5305.field_1388 || arg0.length > method_4599(arg1)) {
            return undefined;
        }
        for (let var3 = 0; var3 < arg0.length; var3++) {
            arg0 = arg0.replace(arg0.charAt(var3), method_4598(arg0.charAt(var3)));
        }
        if (arg0.length <= 0) {
            return undefined;
        } else {
            return arg0.toLowerCase();
        }
    }

    // 822 obf: bootstrap.xh._qhs
    static method_1430(arg0: string): string {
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

    // 822 obf: bootstrap.xh._qhu
    static method_1431(arg0: unknown): number {
        const selector = arg0;
        if (selector === field_5305.field_1391.field_1392) {
            return (field_5305 as typeof field_5305 & { TU_MAX_DISPLAY_LEN: number }).TU_MAX_DISPLAY_LEN;
        } else {
            return (field_5305 as typeof field_5305 & { RS_MAX_DISPLAY_LEN: number }).RS_MAX_DISPLAY_LEN;
        }
    }

    // 822 obf: bootstrap.xh._qhv
    // 822 obf: bootstrap.xh.n
    static method_1432(arg0: number): boolean {
        return (arg0 >= field_5299 && arg0 <= field_5300) || (arg0 >= field_5301 && arg0 <= field_5302);
    }

    // 822 obf: bootstrap.xh._qhw
    // 822 obf: bootstrap.xh.m
    static method_1433(arg0: number): boolean {
        return arg0 >= field_5303 && arg0 <= field_5304;
    }

    // 822 obf: bootstrap.xh._qhy
    // 822 obf: bootstrap.xh.j
    static method_1434(arg0: number): boolean {
        return (
            (arg0 >= field_5303 && arg0 <= field_5304) ||
            (arg0 >= field_5299 && arg0 <= field_5300) ||
            (arg0 >= field_5301 && arg0 <= field_5302)
        );
    }

    // 822 obf: bootstrap.xh._qia
    // 822 obf: bootstrap.xh.h
    static method_1435(arg0: number): string {
        return '<img=' + arg0 + '>';
    }

    // 822 obf: bootstrap.xh._qic
    // 822 obf: bootstrap.xh.e
    static method_1436(arg0: number): boolean {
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

    // 822 obf: bootstrap.xh._qig
    // 822 obf: bootstrap.xh.d
    static method_1437(arg0: number, arg1: number, arg2: unknown, arg3: number): string {
        let var1 = '';
        let var2 = ',';
        let var3 = '.';
        if (arg3 === Language.field_1300.id) {
            var2 = '.';
            var3 = ',';
        }
        if (arg3 === Language.field_1303.id) {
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

    // 822 obf: bootstrap.xh._qii
    // 822 obf: bootstrap.xh.c
    static method_1438(arg0: Int64Parts): string {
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

    // 822 obf: bootstrap.xh._qik
    // 822 obf: bootstrap.xh.b
    static method_1439(arg0: string): Uint8Array {
        const var1 = new Uint8Array(arg0.length);
        for (let var2 = 0; var2 < arg0.length; var2++) {
            var1[var2] = arg0.charCodeAt(var2);
        }
        return var1;
    }

    // 822 obf: bootstrap.xh._qim
    static method_1440(arg0: string, arg1: string): number {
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

    // 822 obf: bootstrap.xh._qin
    static method_1441(arg0: number): string {
        return ((arg0 >> 24) & 255) + '.' + ((arg0 >> 16) & 255) + '.' + ((arg0 >> 8) & 255) + '.' + (arg0 & 255);
    }
}

// 822 obf: bootstrap.xh.r
method_4598 = StringTools.method_1430;

// 822 obf: bootstrap.xh.o
method_4599 = StringTools.method_1431;
