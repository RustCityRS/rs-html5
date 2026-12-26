// 858 obf: bootstrap.vp.i
const field_2530 = '?'.charCodeAt(0);
// 858 obf: bootstrap.vp.m
const field_2531 = 'A'.charCodeAt(0);
// 858 obf: bootstrap.vp.n
const field_2532 = 'a'.charCodeAt(0);
// 858 obf: bootstrap.vp.g
const field_2533 = 'F'.charCodeAt(0);
// 858 obf: bootstrap.vp.d
const field_2534 = 'f'.charCodeAt(0);
// 858 obf: bootstrap.vp.v
const field_2535 = 'Z'.charCodeAt(0);
// 858 obf: bootstrap.vp.h
const field_2536 = 'z'.charCodeAt(0);
// 858 obf: bootstrap.vp.j
const field_2537 = '0'.charCodeAt(0);
// 858 obf: bootstrap.vp.e
const field_2538 = '9'.charCodeAt(0);
// 858 obf: bootstrap.vp.u
const field_2539: Record<number, number> = {};
field_2539['€'.charCodeAt(0)] = 128;
field_2539['‚'.charCodeAt(0)] = 130;
field_2539['ƒ'.charCodeAt(0)] = 131;
field_2539['„'.charCodeAt(0)] = 132;
field_2539['…'.charCodeAt(0)] = 133;
field_2539['†'.charCodeAt(0)] = 134;
field_2539['‡'.charCodeAt(0)] = 135;
field_2539['ˆ'.charCodeAt(0)] = 136;
field_2539['‰'.charCodeAt(0)] = 137;
field_2539['Š'.charCodeAt(0)] = 138;
field_2539['‹'.charCodeAt(0)] = 139;
field_2539['Œ'.charCodeAt(0)] = 140;
field_2539['Ž'.charCodeAt(0)] = 142;
field_2539['‘'.charCodeAt(0)] = 145;
field_2539['’'.charCodeAt(0)] = 146;
field_2539['“'.charCodeAt(0)] = 147;
field_2539['”'.charCodeAt(0)] = 148;
field_2539['•'.charCodeAt(0)] = 149;
field_2539['–'.charCodeAt(0)] = 150;
field_2539['—'.charCodeAt(0)] = 151;
field_2539['˜'.charCodeAt(0)] = 152;
field_2539['™'.charCodeAt(0)] = 153;
field_2539['š'.charCodeAt(0)] = 154;
field_2539['›'.charCodeAt(0)] = 155;
field_2539['œ'.charCodeAt(0)] = 156;
field_2539['ž'.charCodeAt(0)] = 158;
field_2539['Ÿ'.charCodeAt(0)] = 159;

// 858 obf: bootstrap.vp.k
// 858 obf: bootstrap.vp
export class CP1252 {
    // 858 obf: bootstrap.vp.s
    static readonly #field_2540 = [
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

    // 858 obf: bootstrap.vp.c
    static #method_2843(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_2540[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.vp.a
    static #method_2844(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('963 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_2540[var1 - 128];
            if (var2 === 0) {
                var2 = field_2530;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 858 obf: bootstrap.vp._dsv
    static readonly method_17: (arg0: number) => boolean = CP1252.#method_2843;

    // 858 obf: bootstrap.vp._dsx
    static method_18(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_2539[arg0];
        }
        if (var1 === undefined) {
            var1 = field_2530;
        }
        return var1;
    }

    // 858 obf: bootstrap.vp._dsz
    static readonly decodeChar: (arg0: number) => number = CP1252.#method_2844;

    // 858 obf: bootstrap.vp._dta
    static encodeString(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_2539[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_2530;
            }
        }
        return var2;
    }

    // 858 obf: bootstrap.vp.r
    // 858 obf: bootstrap.vp._dtc
    static method_19(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_2540[var5 - 128];
                if (var6 === 0) {
                    var6 = field_2530;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 858 obf: bootstrap.vp.q
    // 858 obf: bootstrap.vp._dte
    static method_20(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_2532 && var4 <= field_2536) || (var4 >= field_2531 && var4 <= field_2535) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_2845(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_2531 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_2537 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_2531 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_2537 + var6);
                }
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.vp.o
    // 858 obf: bootstrap.vp._dtg
    static method_21(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_2532 && var5 <= field_2534) {
                    var6 = 10 + var5 - field_2532;
                } else if (var5 >= field_2531 && var5 <= field_2533) {
                    var6 = 10 + var5 - field_2531;
                } else if (var5 >= field_2537 && var5 <= field_2538) {
                    var6 = var5 - field_2537;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_2532 && var5 <= field_2534) {
                    var6 += 10 + var5 - field_2532;
                } else if (var5 >= field_2531 && var5 <= field_2533) {
                    var6 += 10 + var5 - field_2531;
                } else if (var5 >= field_2537 && var5 <= field_2538) {
                    var6 += var5 - field_2537;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_2843(var6)) {
                    var1 += CP1252.#method_2844(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.vp.t
    static readonly #method_2845 = CP1252.encodeString;
}
