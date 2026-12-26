// 855 obf: bootstrap.baj.r
const field_4661 = '?'.charCodeAt(0);
// 855 obf: bootstrap.baj.d
const field_4662 = 'A'.charCodeAt(0);
// 855 obf: bootstrap.baj.e
const field_4663 = 'a'.charCodeAt(0);
// 855 obf: bootstrap.baj.m
const field_4664 = 'F'.charCodeAt(0);
// 855 obf: bootstrap.baj.a
const field_4665 = 'f'.charCodeAt(0);
// 855 obf: bootstrap.baj.v
const field_4666 = 'Z'.charCodeAt(0);
// 855 obf: bootstrap.baj.q
const field_4667 = 'z'.charCodeAt(0);
// 855 obf: bootstrap.baj.c
const field_4668 = '0'.charCodeAt(0);
// 855 obf: bootstrap.baj.b
const field_4669 = '9'.charCodeAt(0);
// 855 obf: bootstrap.baj.u
const field_4670: Record<number, number> = {};
field_4670['€'.charCodeAt(0)] = 128;
field_4670['‚'.charCodeAt(0)] = 130;
field_4670['ƒ'.charCodeAt(0)] = 131;
field_4670['„'.charCodeAt(0)] = 132;
field_4670['…'.charCodeAt(0)] = 133;
field_4670['†'.charCodeAt(0)] = 134;
field_4670['‡'.charCodeAt(0)] = 135;
field_4670['ˆ'.charCodeAt(0)] = 136;
field_4670['‰'.charCodeAt(0)] = 137;
field_4670['Š'.charCodeAt(0)] = 138;
field_4670['‹'.charCodeAt(0)] = 139;
field_4670['Œ'.charCodeAt(0)] = 140;
field_4670['Ž'.charCodeAt(0)] = 142;
field_4670['‘'.charCodeAt(0)] = 145;
field_4670['’'.charCodeAt(0)] = 146;
field_4670['“'.charCodeAt(0)] = 147;
field_4670['”'.charCodeAt(0)] = 148;
field_4670['•'.charCodeAt(0)] = 149;
field_4670['–'.charCodeAt(0)] = 150;
field_4670['—'.charCodeAt(0)] = 151;
field_4670['˜'.charCodeAt(0)] = 152;
field_4670['™'.charCodeAt(0)] = 153;
field_4670['š'.charCodeAt(0)] = 154;
field_4670['›'.charCodeAt(0)] = 155;
field_4670['œ'.charCodeAt(0)] = 156;
field_4670['ž'.charCodeAt(0)] = 158;
field_4670['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dsh = encodeString

// 855 obf: bootstrap.baj.s
// 855 obf: bootstrap.baj
export class CP1252 {
    // 855 obf: bootstrap.baj.t
    static readonly #field_4671 = [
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

    // 855 obf: bootstrap.baj.o
    static #method_4283(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4671[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.baj.k
    static #method_4284(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('890 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4671[var1 - 128];
            if (var2 === 0) {
                var2 = field_4661;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 855 obf: bootstrap.baj._dsc
    static readonly method_621: (arg0: number) => boolean = CP1252.#method_4283;

    // 855 obf: bootstrap.baj._dse
    static method_622(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4670[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4661;
        }
        return var1;
    }

    // 855 obf: bootstrap.baj._dsg
    static readonly method_623: (arg0: number) => number = CP1252.#method_4284;

    // 855 obf: bootstrap.baj._dsh
    static method_624(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4670[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4661;
            }
        }
        return var2;
    }

    // 855 obf: bootstrap.baj.i
    // 855 obf: bootstrap.baj._dsj
    static method_625(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4671[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4661;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 855 obf: bootstrap.baj.h
    // 855 obf: bootstrap.baj._dsk
    static method_626(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4663 && var4 <= field_4667) || (var4 >= field_4662 && var4 <= field_4666) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_4285(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4662 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4668 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4662 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4668 + var6);
                }
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.baj.g
    // 855 obf: bootstrap.baj._dsl
    static method_627(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4663 && var5 <= field_4665) {
                    var6 = 10 + var5 - field_4663;
                } else if (var5 >= field_4662 && var5 <= field_4664) {
                    var6 = 10 + var5 - field_4662;
                } else if (var5 >= field_4668 && var5 <= field_4669) {
                    var6 = var5 - field_4668;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4663 && var5 <= field_4665) {
                    var6 += 10 + var5 - field_4663;
                } else if (var5 >= field_4662 && var5 <= field_4664) {
                    var6 += 10 + var5 - field_4662;
                } else if (var5 >= field_4668 && var5 <= field_4669) {
                    var6 += var5 - field_4668;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_4283(var6)) {
                    var1 += CP1252.#method_4284(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.baj.j
    static readonly #method_4285 = CP1252.method_624;
}
