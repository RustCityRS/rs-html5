// 855 obf: f.dmk.k
const field_7970 = '?'.charCodeAt(0);
// 855 obf: f.dmk.e
const field_7971 = 'A'.charCodeAt(0);
// 855 obf: f.dmk.g
const field_7972 = 'a'.charCodeAt(0);
// 855 obf: f.dmk.c
const field_7973 = 'F'.charCodeAt(0);
// 855 obf: f.dmk.a
const field_7974 = 'f'.charCodeAt(0);
// 855 obf: f.dmk.t
const field_7975 = 'Z'.charCodeAt(0);
// 855 obf: f.dmk.i
const field_7976 = 'z'.charCodeAt(0);
// 855 obf: f.dmk.d
const field_7977 = '0'.charCodeAt(0);
// 855 obf: f.dmk.b
const field_7978 = '9'.charCodeAt(0);
// 855 obf: f.dmk.s
const field_7979: Record<number, number> = {};
field_7979['€'.charCodeAt(0)] = 128;
field_7979['‚'.charCodeAt(0)] = 130;
field_7979['ƒ'.charCodeAt(0)] = 131;
field_7979['„'.charCodeAt(0)] = 132;
field_7979['…'.charCodeAt(0)] = 133;
field_7979['†'.charCodeAt(0)] = 134;
field_7979['‡'.charCodeAt(0)] = 135;
field_7979['ˆ'.charCodeAt(0)] = 136;
field_7979['‰'.charCodeAt(0)] = 137;
field_7979['Š'.charCodeAt(0)] = 138;
field_7979['‹'.charCodeAt(0)] = 139;
field_7979['Œ'.charCodeAt(0)] = 140;
field_7979['Ž'.charCodeAt(0)] = 142;
field_7979['‘'.charCodeAt(0)] = 145;
field_7979['’'.charCodeAt(0)] = 146;
field_7979['“'.charCodeAt(0)] = 147;
field_7979['”'.charCodeAt(0)] = 148;
field_7979['•'.charCodeAt(0)] = 149;
field_7979['–'.charCodeAt(0)] = 150;
field_7979['—'.charCodeAt(0)] = 151;
field_7979['˜'.charCodeAt(0)] = 152;
field_7979['™'.charCodeAt(0)] = 153;
field_7979['š'.charCodeAt(0)] = 154;
field_7979['›'.charCodeAt(0)] = 155;
field_7979['œ'.charCodeAt(0)] = 156;
field_7979['ž'.charCodeAt(0)] = 158;
field_7979['Ÿ'.charCodeAt(0)] = 159;

// 855 obf: f.dmk.l
// 855 obf: f.dmk
export class CP1252 {
    // 855 obf: f.dmk.p
    static readonly #field_7980 = [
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

    // 855 obf: f.dmk.r
    static #method_6202(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_7980[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: f.dmk.o
    static #method_6203(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('1733 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_7980[var1 - 128];
            if (var2 === 0) {
                var2 = field_7970;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 855 obf: f.dmk._etx
    static readonly method_5691: (arg0: number) => boolean = CP1252.#method_6202;

    // 855 obf: f.dmk._etz
    static method_5692(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_7979[arg0];
        }
        if (var1 === undefined) {
            var1 = field_7970;
        }
        return var1;
    }

    // 855 obf: f.dmk._eub
    static readonly decodeChar: (arg0: number) => number = CP1252.#method_6203;

    // 855 obf: f.dmk._euc
    static encodeString(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_7979[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_7970;
            }
        }
        return var2;
    }

    // 855 obf: f.dmk.m
    // 855 obf: f.dmk._eud
    static method_5693(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_7980[var5 - 128];
                if (var6 === 0) {
                    var6 = field_7970;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 855 obf: f.dmk.j
    // 855 obf: f.dmk._euf
    static method_5694(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_7972 && var4 <= field_7976) || (var4 >= field_7971 && var4 <= field_7975) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_6204(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_7971 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_7977 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_7971 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_7977 + var6);
                }
            }
        }
        return var1;
    }

    // 855 obf: f.dmk.h
    // 855 obf: f.dmk._eug
    static method_5695(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_7972 && var5 <= field_7974) {
                    var6 = 10 + var5 - field_7972;
                } else if (var5 >= field_7971 && var5 <= field_7973) {
                    var6 = 10 + var5 - field_7971;
                } else if (var5 >= field_7977 && var5 <= field_7978) {
                    var6 = var5 - field_7977;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_7972 && var5 <= field_7974) {
                    var6 += 10 + var5 - field_7972;
                } else if (var5 >= field_7971 && var5 <= field_7973) {
                    var6 += 10 + var5 - field_7971;
                } else if (var5 >= field_7977 && var5 <= field_7978) {
                    var6 += var5 - field_7977;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_6202(var6)) {
                    var1 += CP1252.#method_6203(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 855 obf: f.dmk.n
    static readonly #method_6204 = CP1252.encodeString;
}
