// 789 obf: bootstrap.bjo.q
const field_4416 = '?'.charCodeAt(0);
// 789 obf: bootstrap.bjo.d
const field_4417 = 'A'.charCodeAt(0);
// 789 obf: bootstrap.bjo.f
const field_4418 = 'a'.charCodeAt(0);
// 789 obf: bootstrap.bjo.e
const field_4419 = 'F'.charCodeAt(0);
// 789 obf: bootstrap.bjo.a
const field_4420 = 'f'.charCodeAt(0);
// 789 obf: bootstrap.bjo.u
const field_4421 = 'Z'.charCodeAt(0);
// 789 obf: bootstrap.bjo.n
const field_4422 = 'z'.charCodeAt(0);
// 789 obf: bootstrap.bjo.c
const field_4423 = '0'.charCodeAt(0);
// 789 obf: bootstrap.bjo.b
const field_4424 = '9'.charCodeAt(0);
// 789 obf: bootstrap.bjo.t
const field_4425: Record<number, number> = {};
field_4425['€'.charCodeAt(0)] = 128;
field_4425['‚'.charCodeAt(0)] = 130;
field_4425['ƒ'.charCodeAt(0)] = 131;
field_4425['„'.charCodeAt(0)] = 132;
field_4425['…'.charCodeAt(0)] = 133;
field_4425['†'.charCodeAt(0)] = 134;
field_4425['‡'.charCodeAt(0)] = 135;
field_4425['ˆ'.charCodeAt(0)] = 136;
field_4425['‰'.charCodeAt(0)] = 137;
field_4425['Š'.charCodeAt(0)] = 138;
field_4425['‹'.charCodeAt(0)] = 139;
field_4425['Œ'.charCodeAt(0)] = 140;
field_4425['Ž'.charCodeAt(0)] = 142;
field_4425['‘'.charCodeAt(0)] = 145;
field_4425['’'.charCodeAt(0)] = 146;
field_4425['“'.charCodeAt(0)] = 147;
field_4425['”'.charCodeAt(0)] = 148;
field_4425['•'.charCodeAt(0)] = 149;
field_4425['–'.charCodeAt(0)] = 150;
field_4425['—'.charCodeAt(0)] = 151;
field_4425['˜'.charCodeAt(0)] = 152;
field_4425['™'.charCodeAt(0)] = 153;
field_4425['š'.charCodeAt(0)] = 154;
field_4425['›'.charCodeAt(0)] = 155;
field_4425['œ'.charCodeAt(0)] = 156;
field_4425['ž'.charCodeAt(0)] = 158;
field_4425['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dto = encodeString

// 789 obf: bootstrap.bjo.r
// 789 obf: bootstrap.bjo
export class CP1252 {
    // 789 obf: bootstrap.bjo.s
    static readonly #field_4426 = [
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

    // 789 obf: bootstrap.bjo.o
    static #method_4011(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4426[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bjo.k
    static #method_4012(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('539 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4426[var1 - 128];
            if (var2 === 0) {
                var2 = field_4416;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 789 obf: bootstrap.bjo._dtk
    static readonly method_264: (arg0: number) => boolean = CP1252.#method_4011;

    // 789 obf: bootstrap.bjo._dtl
    static method_265(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4425[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4416;
        }
        return var1;
    }

    // 789 obf: bootstrap.bjo._dtm
    static readonly method_266: (arg0: number) => number = CP1252.#method_4012;

    // 789 obf: bootstrap.bjo._dto
    static method_267(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4425[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4416;
            }
        }
        return var2;
    }

    // 789 obf: bootstrap.bjo.i
    // 789 obf: bootstrap.bjo._dtp
    static method_268(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4426[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4416;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 789 obf: bootstrap.bjo.h
    // 789 obf: bootstrap.bjo._dtq
    static method_269(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4418 && var4 <= field_4422) || (var4 >= field_4417 && var4 <= field_4421) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_4013(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4417 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4423 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4417 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4423 + var6);
                }
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.bjo.g
    // 789 obf: bootstrap.bjo._dts
    static method_270(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4418 && var5 <= field_4420) {
                    var6 = 10 + var5 - field_4418;
                } else if (var5 >= field_4417 && var5 <= field_4419) {
                    var6 = 10 + var5 - field_4417;
                } else if (var5 >= field_4423 && var5 <= field_4424) {
                    var6 = var5 - field_4423;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4418 && var5 <= field_4420) {
                    var6 += 10 + var5 - field_4418;
                } else if (var5 >= field_4417 && var5 <= field_4419) {
                    var6 += 10 + var5 - field_4417;
                } else if (var5 >= field_4423 && var5 <= field_4424) {
                    var6 += var5 - field_4423;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_4011(var6)) {
                    var1 += CP1252.#method_4012(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.bjo.j
    static readonly #method_4013 = CP1252.method_267;
}
