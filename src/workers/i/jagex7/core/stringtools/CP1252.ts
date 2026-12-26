// 855 obf: i.baj.r
const field_9877 = '?'.charCodeAt(0);
// 855 obf: i.baj.d
const field_9878 = 'A'.charCodeAt(0);
// 855 obf: i.baj.e
const field_9879 = 'a'.charCodeAt(0);
// 855 obf: i.baj.m
const field_9880 = 'F'.charCodeAt(0);
// 855 obf: i.baj.a
const field_9881 = 'f'.charCodeAt(0);
// 855 obf: i.baj.v
const field_9882 = 'Z'.charCodeAt(0);
// 855 obf: i.baj.q
const field_9883 = 'z'.charCodeAt(0);
// 855 obf: i.baj.c
const field_9884 = '0'.charCodeAt(0);
// 855 obf: i.baj.b
const field_9885 = '9'.charCodeAt(0);
// 855 obf: i.baj.u
const field_9886: Record<number, number> = {};
field_9886['€'.charCodeAt(0)] = 128;
field_9886['‚'.charCodeAt(0)] = 130;
field_9886['ƒ'.charCodeAt(0)] = 131;
field_9886['„'.charCodeAt(0)] = 132;
field_9886['…'.charCodeAt(0)] = 133;
field_9886['†'.charCodeAt(0)] = 134;
field_9886['‡'.charCodeAt(0)] = 135;
field_9886['ˆ'.charCodeAt(0)] = 136;
field_9886['‰'.charCodeAt(0)] = 137;
field_9886['Š'.charCodeAt(0)] = 138;
field_9886['‹'.charCodeAt(0)] = 139;
field_9886['Œ'.charCodeAt(0)] = 140;
field_9886['Ž'.charCodeAt(0)] = 142;
field_9886['‘'.charCodeAt(0)] = 145;
field_9886['’'.charCodeAt(0)] = 146;
field_9886['“'.charCodeAt(0)] = 147;
field_9886['”'.charCodeAt(0)] = 148;
field_9886['•'.charCodeAt(0)] = 149;
field_9886['–'.charCodeAt(0)] = 150;
field_9886['—'.charCodeAt(0)] = 151;
field_9886['˜'.charCodeAt(0)] = 152;
field_9886['™'.charCodeAt(0)] = 153;
field_9886['š'.charCodeAt(0)] = 154;
field_9886['›'.charCodeAt(0)] = 155;
field_9886['œ'.charCodeAt(0)] = 156;
field_9886['ž'.charCodeAt(0)] = 158;
field_9886['Ÿ'.charCodeAt(0)] = 159;

// 855 obf: i.baj.s
// 855 obf: i.baj
export class CP1252 {
    // 855 obf: i.baj.t
    static readonly #field_9887 = [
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

    // 855 obf: i.baj.o
    static #method_7446(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_9887[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: i.baj.k
    static #method_7447(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('890 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_9887[var1 - 128];
            if (var2 === 0) {
                var2 = field_9877;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 855 obf: i.baj._dsc
    static readonly method_7282: (arg0: number) => boolean = CP1252.#method_7446;

    // 855 obf: i.baj._dse
    static method_7283(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_9886[arg0];
        }
        if (var1 === undefined) {
            var1 = field_9877;
        }
        return var1;
    }

    // 855 obf: i.baj._dsg
    static readonly method_7284: (arg0: number) => number = CP1252.#method_7447;

    // 855 obf: i.baj._dsh
    static method_7285(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_9886[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_9877;
            }
        }
        return var2;
    }

    // 855 obf: i.baj.i
    // 855 obf: i.baj._dsj
    static method_7286(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_9887[var5 - 128];
                if (var6 === 0) {
                    var6 = field_9877;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 855 obf: i.baj.h
    // 855 obf: i.baj._dsk
    static method_7287(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_9879 && var4 <= field_9883) || (var4 >= field_9878 && var4 <= field_9882) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_7448(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9878 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9884 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9878 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9884 + var6);
                }
            }
        }
        return var1;
    }

    // 855 obf: i.baj.g
    // 855 obf: i.baj._dsl
    static method_7288(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_9879 && var5 <= field_9881) {
                    var6 = 10 + var5 - field_9879;
                } else if (var5 >= field_9878 && var5 <= field_9880) {
                    var6 = 10 + var5 - field_9878;
                } else if (var5 >= field_9884 && var5 <= field_9885) {
                    var6 = var5 - field_9884;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_9879 && var5 <= field_9881) {
                    var6 += 10 + var5 - field_9879;
                } else if (var5 >= field_9878 && var5 <= field_9880) {
                    var6 += 10 + var5 - field_9878;
                } else if (var5 >= field_9884 && var5 <= field_9885) {
                    var6 += var5 - field_9884;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_7446(var6)) {
                    var1 += CP1252.#method_7447(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 855 obf: i.baj.j
    static readonly #method_7448 = CP1252.method_7285;
}
