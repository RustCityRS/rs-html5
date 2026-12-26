import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.boj
export class class_44 {
    // 831 obf: bootstrap.boj._fcr
    readonly field_2305: number;
    // 831 obf: bootstrap.boj._fct
    readonly field_2304: number;
    // 831 obf: bootstrap.boj._fcv
    readonly field_3973: number;
    readonly #field_4: number[] | null = null;
    readonly #field_5: number[] | null = null;
    readonly #field_8: number = -1;
    readonly #field_9: number = -1;
    readonly #field_10: number[] | null = null;
    readonly #field_11: number[] | null = null;

    // 831 obf: bootstrap.boj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('162 ');
        }
        const var1 = 0;
        const var2 = 1;
        const var3 = 2;
        let var6 = 0;
        let var7 = 0;
        this.field_2305 = var1;
        this.field_2304 = var2;
        this.field_3973 = var3;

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
                throw new Error('161 ' + var14);
            }
        }
    }

    // 831 obf: bootstrap.boj._fcw
    method_1866(): number[] | null {
        return this.#field_4;
    }

    // 831 obf: bootstrap.boj._fcy
    method_3576(): number[] | null {
        return this.#field_5;
    }

    // 831 obf: bootstrap.boj._fcz
    method_1847(): number {
        return this.#field_8;
    }

    // 831 obf: bootstrap.boj._fdb
    method_1849(): number {
        return this.#field_9;
    }

    // 831 obf: bootstrap.boj._fdc
    method_1848(): number[] | null {
        return this.#field_10;
    }

    // 831 obf: bootstrap.boj._fdd
    method_1850(): number[] | null {
        return this.#field_11;
    }
}
