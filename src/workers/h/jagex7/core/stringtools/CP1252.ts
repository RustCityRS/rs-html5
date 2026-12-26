// 854 obf: h.il.n
const field_9902 = '?'.charCodeAt(0);
// 854 obf: h.il.r
const field_9903 = 'A'.charCodeAt(0);
// 854 obf: h.il.s
const field_9904 = 'a'.charCodeAt(0);
// 854 obf: h.il.k
const field_9905 = 'F'.charCodeAt(0);
// 854 obf: h.il.d
const field_9906 = 'f'.charCodeAt(0);
// 854 obf: h.il.v
const field_9907 = 'Z'.charCodeAt(0);
// 854 obf: h.il.m
const field_9908 = 'z'.charCodeAt(0);
// 854 obf: h.il.q
const field_9909 = '0'.charCodeAt(0);
// 854 obf: h.il.i
const field_9910 = '9'.charCodeAt(0);
// 854 obf: h.il.u
const field_9911: Record<number, number> = {};
field_9911['€'.charCodeAt(0)] = 128;
field_9911['‚'.charCodeAt(0)] = 130;
field_9911['ƒ'.charCodeAt(0)] = 131;
field_9911['„'.charCodeAt(0)] = 132;
field_9911['…'.charCodeAt(0)] = 133;
field_9911['†'.charCodeAt(0)] = 134;
field_9911['‡'.charCodeAt(0)] = 135;
field_9911['ˆ'.charCodeAt(0)] = 136;
field_9911['‰'.charCodeAt(0)] = 137;
field_9911['Š'.charCodeAt(0)] = 138;
field_9911['‹'.charCodeAt(0)] = 139;
field_9911['Œ'.charCodeAt(0)] = 140;
field_9911['Ž'.charCodeAt(0)] = 142;
field_9911['‘'.charCodeAt(0)] = 145;
field_9911['’'.charCodeAt(0)] = 146;
field_9911['“'.charCodeAt(0)] = 147;
field_9911['”'.charCodeAt(0)] = 148;
field_9911['•'.charCodeAt(0)] = 149;
field_9911['–'.charCodeAt(0)] = 150;
field_9911['—'.charCodeAt(0)] = 151;
field_9911['˜'.charCodeAt(0)] = 152;
field_9911['™'.charCodeAt(0)] = 153;
field_9911['š'.charCodeAt(0)] = 154;
field_9911['›'.charCodeAt(0)] = 155;
field_9911['œ'.charCodeAt(0)] = 156;
field_9911['ž'.charCodeAt(0)] = 158;
field_9911['Ÿ'.charCodeAt(0)] = 159;

// 854 obf: h.il.o
// 854 obf: h.il
export class CP1252 {
    // 854 obf: h.il.t
    static readonly #field_9912 = [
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

    // 854 obf: h.il.j
    static #method_7454(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_9912[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 854 obf: h.il.g
    static #method_7455(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('1099 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_9912[var1 - 128];
            if (var2 === 0) {
                var2 = field_9902;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 854 obf: h.il._dsp
    static readonly method_7279: (arg0: number) => boolean = CP1252.#method_7454;

    // 854 obf: h.il._dsr
    static method_7280(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_9911[arg0];
        }
        if (var1 === undefined) {
            var1 = field_9902;
        }
        return var1;
    }

    // 854 obf: h.il._dss
    static readonly method_7281: (arg0: number) => number = CP1252.#method_7455;

    // 854 obf: h.il._dsu
    static method_7282(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_9911[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_9902;
            }
        }
        return var2;
    }

    // 854 obf: h.il.c
    // 854 obf: h.il._dsw
    static method_7283(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_9912[var5 - 128];
                if (var6 === 0) {
                    var6 = field_9902;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 854 obf: h.il.b
    // 854 obf: h.il._dsx
    static method_7284(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_9904 && var4 <= field_9908) || (var4 >= field_9903 && var4 <= field_9907) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_7456(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9903 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9909 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9903 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9909 + var6);
                }
            }
        }
        return var1;
    }

    // 854 obf: h.il.a
    // 854 obf: h.il._dsz
    static method_7285(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_9904 && var5 <= field_9906) {
                    var6 = 10 + var5 - field_9904;
                } else if (var5 >= field_9903 && var5 <= field_9905) {
                    var6 = 10 + var5 - field_9903;
                } else if (var5 >= field_9909 && var5 <= field_9910) {
                    var6 = var5 - field_9909;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_9904 && var5 <= field_9906) {
                    var6 += 10 + var5 - field_9904;
                } else if (var5 >= field_9903 && var5 <= field_9905) {
                    var6 += 10 + var5 - field_9903;
                } else if (var5 >= field_9909 && var5 <= field_9910) {
                    var6 += var5 - field_9909;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_7454(var6)) {
                    var1 += CP1252.#method_7455(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 854 obf: h.il.e
    static readonly #method_7456 = CP1252.method_7282;
}
