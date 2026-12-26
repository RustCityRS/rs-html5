// 831 obf: bootstrap.bal.r
const field_4534 = '?'.charCodeAt(0);
// 831 obf: bootstrap.bal.c
const field_4535 = 'A'.charCodeAt(0);
// 831 obf: bootstrap.bal.e
const field_4536 = 'a'.charCodeAt(0);
// 831 obf: bootstrap.bal.n
const field_4537 = 'F'.charCodeAt(0);
// 831 obf: bootstrap.bal.a
const field_4538 = 'f'.charCodeAt(0);
// 831 obf: bootstrap.bal.v
const field_4539 = 'Z'.charCodeAt(0);
// 831 obf: bootstrap.bal.q
const field_4540 = 'z'.charCodeAt(0);
// 831 obf: bootstrap.bal.b
const field_4541 = '0'.charCodeAt(0);
// 831 obf: bootstrap.bal.d
const field_4542 = '9'.charCodeAt(0);
// 831 obf: bootstrap.bal.u
const field_4543: Record<number, number> = {};
field_4543['€'.charCodeAt(0)] = 128;
field_4543['‚'.charCodeAt(0)] = 130;
field_4543['ƒ'.charCodeAt(0)] = 131;
field_4543['„'.charCodeAt(0)] = 132;
field_4543['…'.charCodeAt(0)] = 133;
field_4543['†'.charCodeAt(0)] = 134;
field_4543['‡'.charCodeAt(0)] = 135;
field_4543['ˆ'.charCodeAt(0)] = 136;
field_4543['‰'.charCodeAt(0)] = 137;
field_4543['Š'.charCodeAt(0)] = 138;
field_4543['‹'.charCodeAt(0)] = 139;
field_4543['Œ'.charCodeAt(0)] = 140;
field_4543['Ž'.charCodeAt(0)] = 142;
field_4543['‘'.charCodeAt(0)] = 145;
field_4543['’'.charCodeAt(0)] = 146;
field_4543['“'.charCodeAt(0)] = 147;
field_4543['”'.charCodeAt(0)] = 148;
field_4543['•'.charCodeAt(0)] = 149;
field_4543['–'.charCodeAt(0)] = 150;
field_4543['—'.charCodeAt(0)] = 151;
field_4543['˜'.charCodeAt(0)] = 152;
field_4543['™'.charCodeAt(0)] = 153;
field_4543['š'.charCodeAt(0)] = 154;
field_4543['›'.charCodeAt(0)] = 155;
field_4543['œ'.charCodeAt(0)] = 156;
field_4543['ž'.charCodeAt(0)] = 158;
field_4543['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dvk = encodeString

// 831 obf: bootstrap.bal.s
// 831 obf: bootstrap.bal
export class CP1252 {
    // 831 obf: bootstrap.bal.t
    static readonly #field_4544 = [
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

    // 831 obf: bootstrap.bal.o
    static #method_4164(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4544[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.bal.k
    static #method_4165(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('99 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4544[var1 - 128];
            if (var2 === 0) {
                var2 = field_4534;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 831 obf: bootstrap.bal._dve
    static readonly method_196: (arg0: number) => boolean = CP1252.#method_4164;

    // 831 obf: bootstrap.bal._dvg
    static method_197(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4543[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4534;
        }
        return var1;
    }

    // 831 obf: bootstrap.bal._dvi
    static readonly method_198: (arg0: number) => number = CP1252.#method_4165;

    // 831 obf: bootstrap.bal._dvk
    static method_199(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4543[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4534;
            }
        }
        return var2;
    }

    // 831 obf: bootstrap.bal.i
    // 831 obf: bootstrap.bal._dvm
    static method_200(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4544[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4534;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 831 obf: bootstrap.bal.h
    // 831 obf: bootstrap.bal._dvn
    static method_201(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4536 && var4 <= field_4540) || (var4 >= field_4535 && var4 <= field_4539) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_4166(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4535 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4541 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4535 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4541 + var6);
                }
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bal.g
    // 831 obf: bootstrap.bal._dvo
    static method_202(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4536 && var5 <= field_4538) {
                    var6 = 10 + var5 - field_4536;
                } else if (var5 >= field_4535 && var5 <= field_4537) {
                    var6 = 10 + var5 - field_4535;
                } else if (var5 >= field_4541 && var5 <= field_4542) {
                    var6 = var5 - field_4541;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4536 && var5 <= field_4538) {
                    var6 += 10 + var5 - field_4536;
                } else if (var5 >= field_4535 && var5 <= field_4537) {
                    var6 += 10 + var5 - field_4535;
                } else if (var5 >= field_4541 && var5 <= field_4542) {
                    var6 += var5 - field_4541;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_4164(var6)) {
                    var1 += CP1252.#method_4165(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bal.j
    static readonly #method_4166 = CP1252.method_199;
}
