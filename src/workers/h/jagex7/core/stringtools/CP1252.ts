// 855 obf: h.exh.k
const field_9713 = '?'.charCodeAt(0);
// 855 obf: h.exh.e
const field_9714 = 'A'.charCodeAt(0);
// 855 obf: h.exh.g
const field_9715 = 'a'.charCodeAt(0);
// 855 obf: h.exh.c
const field_9716 = 'F'.charCodeAt(0);
// 855 obf: h.exh.a
const field_9717 = 'f'.charCodeAt(0);
// 855 obf: h.exh.t
const field_9718 = 'Z'.charCodeAt(0);
// 855 obf: h.exh.i
const field_9719 = 'z'.charCodeAt(0);
// 855 obf: h.exh.d
const field_9720 = '0'.charCodeAt(0);
// 855 obf: h.exh.b
const field_9721 = '9'.charCodeAt(0);
// 855 obf: h.exh.s
const field_9722: Record<number, number> = {};
field_9722['€'.charCodeAt(0)] = 128;
field_9722['‚'.charCodeAt(0)] = 130;
field_9722['ƒ'.charCodeAt(0)] = 131;
field_9722['„'.charCodeAt(0)] = 132;
field_9722['…'.charCodeAt(0)] = 133;
field_9722['†'.charCodeAt(0)] = 134;
field_9722['‡'.charCodeAt(0)] = 135;
field_9722['ˆ'.charCodeAt(0)] = 136;
field_9722['‰'.charCodeAt(0)] = 137;
field_9722['Š'.charCodeAt(0)] = 138;
field_9722['‹'.charCodeAt(0)] = 139;
field_9722['Œ'.charCodeAt(0)] = 140;
field_9722['Ž'.charCodeAt(0)] = 142;
field_9722['‘'.charCodeAt(0)] = 145;
field_9722['’'.charCodeAt(0)] = 146;
field_9722['“'.charCodeAt(0)] = 147;
field_9722['”'.charCodeAt(0)] = 148;
field_9722['•'.charCodeAt(0)] = 149;
field_9722['–'.charCodeAt(0)] = 150;
field_9722['—'.charCodeAt(0)] = 151;
field_9722['˜'.charCodeAt(0)] = 152;
field_9722['™'.charCodeAt(0)] = 153;
field_9722['š'.charCodeAt(0)] = 154;
field_9722['›'.charCodeAt(0)] = 155;
field_9722['œ'.charCodeAt(0)] = 156;
field_9722['ž'.charCodeAt(0)] = 158;
field_9722['Ÿ'.charCodeAt(0)] = 159;

// 855 obf: h.exh.l
// 855 obf: h.exh
export class CP1252 {
    // 855 obf: h.exh.p
    static readonly #field_9723 = [
        '€'.charCodeAt(0),
        0,
        '‚'.charCodeAt(0),
        'ƒ'.charCodeAt(0),
        '„'.charCodeAt(0),
        '…'.charCodeAt(0),
        '†'.charCodeAt(0),
        '‡'.charCodeAt(0),
        'ˆ'.charCodeAt(0),
        '‰'.charCodeAt(0),
        'Š'.charCodeAt(0),
        '‹'.charCodeAt(0),
        'Œ'.charCodeAt(0),
        0,
        'Ž'.charCodeAt(0),
        0,
        0,
        '‘'.charCodeAt(0),
        '’'.charCodeAt(0),
        '“'.charCodeAt(0),
        '”'.charCodeAt(0),
        '•'.charCodeAt(0),
        '–'.charCodeAt(0),
        '—'.charCodeAt(0),
        '˜'.charCodeAt(0),
        '™'.charCodeAt(0),
        'š'.charCodeAt(0),
        '›'.charCodeAt(0),
        'œ'.charCodeAt(0),
        0,
        'ž'.charCodeAt(0),
        'Ÿ'.charCodeAt(0)
    ];

    // 855 obf: h.exh.r
    static #method_7256(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_9723[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: h.exh.o
    static #method_7257(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('2457 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_9723[var1 - 128];
            if (var2 === 0) {
                var2 = field_9713;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 855 obf: h.exh._etx
    static readonly method_6917: (arg0: number) => boolean = CP1252.#method_7256;

    // 855 obf: h.exh._etz
    static method_6918(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_9722[arg0];
        }
        if (var1 === undefined) {
            var1 = field_9713;
        }
        return var1;
    }

    // 855 obf: h.exh._eub
    static readonly decodeChar: (arg0: number) => number = CP1252.#method_7257;

    // 855 obf: h.exh._euc
    static encodeString(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_9722[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_9713;
            }
        }
        return var2;
    }

    // 855 obf: h.exh.m
    // 855 obf: h.exh._eud
    static method_6919(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_9723[var5 - 128];
                if (var6 === 0) {
                    var6 = field_9713;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 855 obf: h.exh.j
    // 855 obf: h.exh._euf
    static method_6920(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_9715 && var4 <= field_9719) || (var4 >= field_9714 && var4 <= field_9718) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_7258(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9714 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9720 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9714 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9720 + var6);
                }
            }
        }
        return var1;
    }

    // 855 obf: h.exh.h
    // 855 obf: h.exh._eug
    static method_6921(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_9715 && var5 <= field_9717) {
                    var6 = 10 + var5 - field_9715;
                } else if (var5 >= field_9714 && var5 <= field_9716) {
                    var6 = 10 + var5 - field_9714;
                } else if (var5 >= field_9720 && var5 <= field_9721) {
                    var6 = var5 - field_9720;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_9715 && var5 <= field_9717) {
                    var6 += 10 + var5 - field_9715;
                } else if (var5 >= field_9714 && var5 <= field_9716) {
                    var6 += 10 + var5 - field_9714;
                } else if (var5 >= field_9720 && var5 <= field_9721) {
                    var6 += var5 - field_9720;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_7256(var6)) {
                    var1 += CP1252.#method_7257(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 855 obf: h.exh.n
    static readonly #method_7258 = CP1252.encodeString;
}
