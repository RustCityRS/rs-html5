// 822 obf: bootstrap.lm.r
const field_4524 = '?'.charCodeAt(0);
// 822 obf: bootstrap.lm.d
const field_4525 = 'A'.charCodeAt(0);
// 822 obf: bootstrap.lm.e
const field_4526 = 'a'.charCodeAt(0);
// 822 obf: bootstrap.lm.k
const field_4527 = 'F'.charCodeAt(0);
// 822 obf: bootstrap.lm.a
const field_4528 = 'f'.charCodeAt(0);
// 822 obf: bootstrap.lm.v
const field_4529 = 'Z'.charCodeAt(0);
// 822 obf: bootstrap.lm.q
const field_4530 = 'z'.charCodeAt(0);
// 822 obf: bootstrap.lm.b
const field_4531 = '0'.charCodeAt(0);
// 822 obf: bootstrap.lm.c
const field_4532 = '9'.charCodeAt(0);
// 822 obf: bootstrap.lm.u
const field_4533: Record<number, number> = {};
field_4533['€'.charCodeAt(0)] = 128;
field_4533['‚'.charCodeAt(0)] = 130;
field_4533['ƒ'.charCodeAt(0)] = 131;
field_4533['„'.charCodeAt(0)] = 132;
field_4533['…'.charCodeAt(0)] = 133;
field_4533['†'.charCodeAt(0)] = 134;
field_4533['‡'.charCodeAt(0)] = 135;
field_4533['ˆ'.charCodeAt(0)] = 136;
field_4533['‰'.charCodeAt(0)] = 137;
field_4533['Š'.charCodeAt(0)] = 138;
field_4533['‹'.charCodeAt(0)] = 139;
field_4533['Œ'.charCodeAt(0)] = 140;
field_4533['Ž'.charCodeAt(0)] = 142;
field_4533['‘'.charCodeAt(0)] = 145;
field_4533['’'.charCodeAt(0)] = 146;
field_4533['“'.charCodeAt(0)] = 147;
field_4533['”'.charCodeAt(0)] = 148;
field_4533['•'.charCodeAt(0)] = 149;
field_4533['–'.charCodeAt(0)] = 150;
field_4533['—'.charCodeAt(0)] = 151;
field_4533['˜'.charCodeAt(0)] = 152;
field_4533['™'.charCodeAt(0)] = 153;
field_4533['š'.charCodeAt(0)] = 154;
field_4533['›'.charCodeAt(0)] = 155;
field_4533['œ'.charCodeAt(0)] = 156;
field_4533['ž'.charCodeAt(0)] = 158;
field_4533['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dvh = encodeString

// 822 obf: bootstrap.lm.s
// 822 obf: bootstrap.lm
export class CP1252 {
    // 822 obf: bootstrap.lm.t
    static readonly #field_4534 = [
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

    // 822 obf: bootstrap.lm.o
    static #method_4163(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4534[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.lm.m
    static #method_4164(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('836 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4534[var1 - 128];
            if (var2 === 0) {
                var2 = field_4524;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 822 obf: bootstrap.lm._dvc
    static readonly method_371: (arg0: number) => boolean = CP1252.#method_4163;

    // 822 obf: bootstrap.lm._dvd
    static method_372(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4533[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4524;
        }
        return var1;
    }

    // 822 obf: bootstrap.lm._dvf
    static readonly method_373: (arg0: number) => number = CP1252.#method_4164;

    // 822 obf: bootstrap.lm._dvh
    static method_374(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4533[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4524;
            }
        }
        return var2;
    }

    // 822 obf: bootstrap.lm.i
    // 822 obf: bootstrap.lm._dvi
    static method_375(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4534[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4524;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 822 obf: bootstrap.lm.h
    // 822 obf: bootstrap.lm._dvj
    static method_376(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4526 && var4 <= field_4530) || (var4 >= field_4525 && var4 <= field_4529) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_4165(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4525 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4531 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4525 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4531 + var6);
                }
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.lm.g
    // 822 obf: bootstrap.lm._dvl
    static method_377(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4526 && var5 <= field_4528) {
                    var6 = 10 + var5 - field_4526;
                } else if (var5 >= field_4525 && var5 <= field_4527) {
                    var6 = 10 + var5 - field_4525;
                } else if (var5 >= field_4531 && var5 <= field_4532) {
                    var6 = var5 - field_4531;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4526 && var5 <= field_4528) {
                    var6 += 10 + var5 - field_4526;
                } else if (var5 >= field_4525 && var5 <= field_4527) {
                    var6 += 10 + var5 - field_4525;
                } else if (var5 >= field_4531 && var5 <= field_4532) {
                    var6 += var5 - field_4531;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_4163(var6)) {
                    var1 += CP1252.#method_4164(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.lm.j
    static readonly #method_4165 = CP1252.method_374;
}
