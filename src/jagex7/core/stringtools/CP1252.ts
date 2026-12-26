// 783 obf: bootstrap.byr.o
const field_4302 = '?'.charCodeAt(0);
// 783 obf: bootstrap.byr.d
const field_4303 = 'A'.charCodeAt(0);
// 783 obf: bootstrap.byr.e
const field_4304 = 'a'.charCodeAt(0);
// 783 obf: bootstrap.byr.h
const field_4305 = 'F'.charCodeAt(0);
// 783 obf: bootstrap.byr.a
const field_4306 = 'f'.charCodeAt(0);
// 783 obf: bootstrap.byr.u
const field_4307 = 'Z'.charCodeAt(0);
// 783 obf: bootstrap.byr.m
const field_4308 = 'z'.charCodeAt(0);
// 783 obf: bootstrap.byr.c
const field_4309 = '0'.charCodeAt(0);
// 783 obf: bootstrap.byr.b
const field_4310 = '9'.charCodeAt(0);
// 783 obf: bootstrap.byr.t
const field_4311: Record<number, number> = {};
field_4311['€'.charCodeAt(0)] = 128;
field_4311['‚'.charCodeAt(0)] = 130;
field_4311['ƒ'.charCodeAt(0)] = 131;
field_4311['„'.charCodeAt(0)] = 132;
field_4311['…'.charCodeAt(0)] = 133;
field_4311['†'.charCodeAt(0)] = 134;
field_4311['‡'.charCodeAt(0)] = 135;
field_4311['ˆ'.charCodeAt(0)] = 136;
field_4311['‰'.charCodeAt(0)] = 137;
field_4311['Š'.charCodeAt(0)] = 138;
field_4311['‹'.charCodeAt(0)] = 139;
field_4311['Œ'.charCodeAt(0)] = 140;
field_4311['Ž'.charCodeAt(0)] = 142;
field_4311['‘'.charCodeAt(0)] = 145;
field_4311['’'.charCodeAt(0)] = 146;
field_4311['“'.charCodeAt(0)] = 147;
field_4311['”'.charCodeAt(0)] = 148;
field_4311['•'.charCodeAt(0)] = 149;
field_4311['–'.charCodeAt(0)] = 150;
field_4311['—'.charCodeAt(0)] = 151;
field_4311['˜'.charCodeAt(0)] = 152;
field_4311['™'.charCodeAt(0)] = 153;
field_4311['š'.charCodeAt(0)] = 154;
field_4311['›'.charCodeAt(0)] = 155;
field_4311['œ'.charCodeAt(0)] = 156;
field_4311['ž'.charCodeAt(0)] = 158;
field_4311['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dsc = encodeString

// 783 obf: bootstrap.byr.q
// 783 obf: bootstrap.byr
export class CP1252 {
    // 783 obf: bootstrap.byr.s
    static readonly #field_4312 = [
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

    // 783 obf: bootstrap.byr.r
    static #method_3998(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4312[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.byr.k
    static #method_3999(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('1001 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4312[var1 - 128];
            if (var2 === 0) {
                var2 = field_4302;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 783 obf: bootstrap.byr._drx
    static readonly method_440: (arg0: number) => boolean = CP1252.#method_3998;

    // 783 obf: bootstrap.byr._drz
    static method_441(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4311[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4302;
        }
        return var1;
    }

    // 783 obf: bootstrap.byr._dsb
    static readonly method_442: (arg0: number) => number = CP1252.#method_3999;

    // 783 obf: bootstrap.byr._dsc
    static method_443(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4311[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4302;
            }
        }
        return var2;
    }

    // 783 obf: bootstrap.byr.i
    // 783 obf: bootstrap.byr._dse
    static method_444(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4312[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4302;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 783 obf: bootstrap.byr.g
    // 783 obf: bootstrap.byr._dsg
    static method_445(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4304 && var4 <= field_4308) || (var4 >= field_4303 && var4 <= field_4307) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_4000(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4303 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4309 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4303 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4309 + var6);
                }
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.byr.f
    // 783 obf: bootstrap.byr._dsi
    static method_446(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4304 && var5 <= field_4306) {
                    var6 = 10 + var5 - field_4304;
                } else if (var5 >= field_4303 && var5 <= field_4305) {
                    var6 = 10 + var5 - field_4303;
                } else if (var5 >= field_4309 && var5 <= field_4310) {
                    var6 = var5 - field_4309;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4304 && var5 <= field_4306) {
                    var6 += 10 + var5 - field_4304;
                } else if (var5 >= field_4303 && var5 <= field_4305) {
                    var6 += 10 + var5 - field_4303;
                } else if (var5 >= field_4309 && var5 <= field_4310) {
                    var6 += var5 - field_4309;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_3998(var6)) {
                    var1 += CP1252.#method_3999(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.byr.j
    static readonly #method_4000 = CP1252.method_443;
}
