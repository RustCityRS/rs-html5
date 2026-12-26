import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.yb
export class class_123 {
    // 855 obf: bootstrap.yb._eyv
    readonly field_3306: number;
    // 855 obf: bootstrap.yb._eyw
    readonly field_3305: number;
    // 855 obf: bootstrap.yb._eyx
    readonly field_3608: number;
    readonly #field_4: number[] | null = null;
    readonly #field_5: number[] | null = null;
    readonly #field_8: number = -1;
    readonly #field_9: number = -1;
    readonly #field_10: number[] | null = null;
    readonly #field_11: number[] | null = null;

    // 855 obf: bootstrap.yb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('953 ');
        }
        const var1 = 0;
        const var2 = 1;
        const var3 = 2;
        let var6 = 0;
        let var7 = 0;
        this.field_3306 = var1;
        this.field_3305 = var2;
        this.field_3608 = var3;

        const var13 = arg0.data;
        while (true) {
            const var14 = var13.g1();
            if (var14 === 0) {
                break;
            } else if (var14 === 1) {
                this.#field_4 = new Array<number>(var13.g1());
                var6 = 0;
                var7 = 0;
                for (let var15 = 0; var15 < this.#field_4.length; var15++) {
                    this.#field_4[var15] = var13.g1();
                    if (this.#field_4[var15] === var1) {
                        var6++;
                    } else if (this.#field_4[var15] === var3) {
                        var7++;
                    }
                }
            } else if (var14 === 3) {
                this.#field_8 = var13.g1();
            } else if (var14 === 4) {
                this.#field_9 = var13.g1();
            } else if (var14 === 5) {
                this.#field_10 = new Array<number>(var13.g1());
                for (let var16 = 0; var16 < this.#field_10.length; var16++) {
                    this.#field_10[var16] = var13.g1();
                }
            } else if (var14 === 6) {
                this.#field_11 = new Array<number>(var13.g1());
                for (let var17 = 0; var17 < this.#field_11.length; var17++) {
                    this.#field_11[var17] = var13.g1();
                }
            } else if (var14 === 7) {
                this.#field_5 = new Array<number>(this.#field_4!.length);
                for (let var18 = 0; var18 < this.#field_4!.length; var18++) {
                    this.#field_5[var18] = var13.g1() - 1;
                }
            } else {
                throw new Error('952 ' + var14);
            }
        }
    }

    // 855 obf: bootstrap.yb._eyz
    method_3082(): number[] | null {
        return this.#field_4;
    }

    // 855 obf: bootstrap.yb._eza
    method_3534(): number[] | null {
        return this.#field_5;
    }

    // 855 obf: bootstrap.yb._ezb
    method_3070(): number {
        return this.#field_8;
    }

    // 855 obf: bootstrap.yb._ezd
    method_3072(): number {
        return this.#field_9;
    }

    // 855 obf: bootstrap.yb._eze
    method_3071(): number[] | null {
        return this.#field_10;
    }

    // 855 obf: bootstrap.yb._ezg
    method_3073(): number[] | null {
        return this.#field_11;
    }
}
