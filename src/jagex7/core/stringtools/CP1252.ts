// 780 obf: bootstrap.rz.j
const field_4227 = '?'.charCodeAt(0);
// 780 obf: bootstrap.rz.n
const field_4228 = 'A'.charCodeAt(0);
// 780 obf: bootstrap.rz.o
const field_4229 = 'a'.charCodeAt(0);
// 780 obf: bootstrap.rz.h
const field_4230 = 'F'.charCodeAt(0);
// 780 obf: bootstrap.rz.c
const field_4231 = 'f'.charCodeAt(0);
// 780 obf: bootstrap.rz.t
const field_4232 = 'Z'.charCodeAt(0);
// 780 obf: bootstrap.rz.i
const field_4233 = 'z'.charCodeAt(0);
// 780 obf: bootstrap.rz.m
const field_4234 = '0'.charCodeAt(0);
// 780 obf: bootstrap.rz.g
const field_4235 = '9'.charCodeAt(0);
// 780 obf: bootstrap.rz.s
const field_4236: Record<number, number> = {};
field_4236['€'.charCodeAt(0)] = 128;
field_4236['‚'.charCodeAt(0)] = 130;
field_4236['ƒ'.charCodeAt(0)] = 131;
field_4236['„'.charCodeAt(0)] = 132;
field_4236['…'.charCodeAt(0)] = 133;
field_4236['†'.charCodeAt(0)] = 134;
field_4236['‡'.charCodeAt(0)] = 135;
field_4236['ˆ'.charCodeAt(0)] = 136;
field_4236['‰'.charCodeAt(0)] = 137;
field_4236['Š'.charCodeAt(0)] = 138;
field_4236['‹'.charCodeAt(0)] = 139;
field_4236['Œ'.charCodeAt(0)] = 140;
field_4236['Ž'.charCodeAt(0)] = 142;
field_4236['‘'.charCodeAt(0)] = 145;
field_4236['’'.charCodeAt(0)] = 146;
field_4236['“'.charCodeAt(0)] = 147;
field_4236['”'.charCodeAt(0)] = 148;
field_4236['•'.charCodeAt(0)] = 149;
field_4236['–'.charCodeAt(0)] = 150;
field_4236['—'.charCodeAt(0)] = 151;
field_4236['˜'.charCodeAt(0)] = 152;
field_4236['™'.charCodeAt(0)] = 153;
field_4236['š'.charCodeAt(0)] = 154;
field_4236['›'.charCodeAt(0)] = 155;
field_4236['œ'.charCodeAt(0)] = 156;
field_4236['ž'.charCodeAt(0)] = 158;
field_4236['Ÿ'.charCodeAt(0)] = 159;

// Candidate method: _dsw = encodeString

// 780 obf: bootstrap.rz.k
// 780 obf: bootstrap.rz
export class CP1252 {
    // 780 obf: bootstrap.rz.q
    static readonly #field_4237 = [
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

    // 780 obf: bootstrap.rz.f
    static #method_3939(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_4237[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.rz.d
    static #method_3940(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('725 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_4237[var1 - 128];
            if (var2 === 0) {
                var2 = field_4227;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 780 obf: bootstrap.rz._dsr
    static readonly method_219: (arg0: number) => boolean = CP1252.#method_3939;

    // 780 obf: bootstrap.rz._dss
    static method_220(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_4236[arg0];
        }
        if (var1 === undefined) {
            var1 = field_4227;
        }
        return var1;
    }

    // 780 obf: bootstrap.rz._dsu
    static readonly method_221: (arg0: number) => number = CP1252.#method_3940;

    // 780 obf: bootstrap.rz._dsw
    static method_222(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_4236[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_4227;
            }
        }
        return var2;
    }

    // 780 obf: bootstrap.rz.a
    // 780 obf: bootstrap.rz._dsy
    static method_223(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_4237[var5 - 128];
                if (var6 === 0) {
                    var6 = field_4227;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 780 obf: bootstrap.rz.r
    // 780 obf: bootstrap.rz._dta
    static method_224(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_4229 && var4 <= field_4233) || (var4 >= field_4228 && var4 <= field_4232) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_3941(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4228 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4234 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_4228 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_4234 + var6);
                }
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.rz.p
    // 780 obf: bootstrap.rz._dtc
    static method_225(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_4229 && var5 <= field_4231) {
                    var6 = 10 + var5 - field_4229;
                } else if (var5 >= field_4228 && var5 <= field_4230) {
                    var6 = 10 + var5 - field_4228;
                } else if (var5 >= field_4234 && var5 <= field_4235) {
                    var6 = var5 - field_4234;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_4229 && var5 <= field_4231) {
                    var6 += 10 + var5 - field_4229;
                } else if (var5 >= field_4228 && var5 <= field_4230) {
                    var6 += 10 + var5 - field_4228;
                } else if (var5 >= field_4234 && var5 <= field_4235) {
                    var6 += var5 - field_4234;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_3939(var6)) {
                    var1 += CP1252.#method_3940(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.rz.b
    static readonly #method_3941 = CP1252.method_222;
}
