// 858 obf: g.exh.k
const field_7997 = '?'.charCodeAt(0);
// 858 obf: g.exh.e
const field_7998 = 'A'.charCodeAt(0);
// 858 obf: g.exh.g
const field_7999 = 'a'.charCodeAt(0);
// 858 obf: g.exh.c
const field_8000 = 'F'.charCodeAt(0);
// 858 obf: g.exh.a
const field_8001 = 'f'.charCodeAt(0);
// 858 obf: g.exh.t
const field_8002 = 'Z'.charCodeAt(0);
// 858 obf: g.exh.i
const field_8003 = 'z'.charCodeAt(0);
// 858 obf: g.exh.d
const field_8004 = '0'.charCodeAt(0);
// 858 obf: g.exh.b
const field_8005 = '9'.charCodeAt(0);
// 858 obf: g.exh.s
const field_8006: Record<number, number> = {};
field_8006['€'.charCodeAt(0)] = 128;
field_8006['‚'.charCodeAt(0)] = 130;
field_8006['ƒ'.charCodeAt(0)] = 131;
field_8006['„'.charCodeAt(0)] = 132;
field_8006['…'.charCodeAt(0)] = 133;
field_8006['†'.charCodeAt(0)] = 134;
field_8006['‡'.charCodeAt(0)] = 135;
field_8006['ˆ'.charCodeAt(0)] = 136;
field_8006['‰'.charCodeAt(0)] = 137;
field_8006['Š'.charCodeAt(0)] = 138;
field_8006['‹'.charCodeAt(0)] = 139;
field_8006['Œ'.charCodeAt(0)] = 140;
field_8006['Ž'.charCodeAt(0)] = 142;
field_8006['‘'.charCodeAt(0)] = 145;
field_8006['’'.charCodeAt(0)] = 146;
field_8006['“'.charCodeAt(0)] = 147;
field_8006['”'.charCodeAt(0)] = 148;
field_8006['•'.charCodeAt(0)] = 149;
field_8006['–'.charCodeAt(0)] = 150;
field_8006['—'.charCodeAt(0)] = 151;
field_8006['˜'.charCodeAt(0)] = 152;
field_8006['™'.charCodeAt(0)] = 153;
field_8006['š'.charCodeAt(0)] = 154;
field_8006['›'.charCodeAt(0)] = 155;
field_8006['œ'.charCodeAt(0)] = 156;
field_8006['ž'.charCodeAt(0)] = 158;
field_8006['Ÿ'.charCodeAt(0)] = 159;

// 858 obf: g.exh.l
// 858 obf: g.exh
export class CP1252 {
    // 858 obf: g.exh.p
    static readonly #field_8007 = [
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

    // 858 obf: g.exh.r
    static #method_6070(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_8007[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 858 obf: g.exh.o
    static #method_6071(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('2457 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_8007[var1 - 128];
            if (var2 === 0) {
                var2 = field_7997;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 858 obf: g.exh._etx
    static readonly method_5729: (arg0: number) => boolean = CP1252.#method_6070;

    // 858 obf: g.exh._etz
    static method_5730(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_8006[arg0];
        }
        if (var1 === undefined) {
            var1 = field_7997;
        }
        return var1;
    }

    // 858 obf: g.exh._eub
    static readonly decodeChar: (arg0: number) => number = CP1252.#method_6071;

    // 858 obf: g.exh._euc
    static encodeString(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_8006[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_7997;
            }
        }
        return var2;
    }

    // 858 obf: g.exh.m
    // 858 obf: g.exh._eud
    static method_5731(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_8007[var5 - 128];
                if (var6 === 0) {
                    var6 = field_7997;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 858 obf: g.exh.j
    // 858 obf: g.exh._euf
    static method_5732(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_7999 && var4 <= field_8003) || (var4 >= field_7998 && var4 <= field_8002) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_6072(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_7998 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_8004 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_7998 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_8004 + var6);
                }
            }
        }
        return var1;
    }

    // 858 obf: g.exh.h
    // 858 obf: g.exh._eug
    static method_5733(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_7999 && var5 <= field_8001) {
                    var6 = 10 + var5 - field_7999;
                } else if (var5 >= field_7998 && var5 <= field_8000) {
                    var6 = 10 + var5 - field_7998;
                } else if (var5 >= field_8004 && var5 <= field_8005) {
                    var6 = var5 - field_8004;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_7999 && var5 <= field_8001) {
                    var6 += 10 + var5 - field_7999;
                } else if (var5 >= field_7998 && var5 <= field_8000) {
                    var6 += 10 + var5 - field_7998;
                } else if (var5 >= field_8004 && var5 <= field_8005) {
                    var6 += var5 - field_8004;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_6070(var6)) {
                    var1 += CP1252.#method_6071(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 858 obf: g.exh.n
    static readonly #method_6072 = CP1252.encodeString;
}
