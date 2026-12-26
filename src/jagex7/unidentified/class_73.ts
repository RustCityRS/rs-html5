import type { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.bum
export class class_73 {
    // 783 obf: bootstrap.bum._ewp
    readonly field_2977: number;
    // 783 obf: bootstrap.bum._ewq
    readonly field_2976: number;
    // 783 obf: bootstrap.bum._ews
    readonly field_3058: number;
    readonly #field_4: number[] | null = null;
    readonly #field_5: number[] | null = null;
    readonly #field_8: number = -1;
    readonly #field_9: number = -1;
    readonly #field_10: number[] | null = null;
    readonly #field_11: number[] | null = null;

    // 783 obf: bootstrap.bum.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1057 ');
        }
        const var1 = 0;
        const var2 = 1;
        const var3 = 2;
        let var6 = 0;
        let var7 = 0;
        this.field_2977 = var1;
        this.field_2976 = var2;
        this.field_3058 = var3;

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
                throw new Error('1056 ' + var14);
            }
        }
    }

    // 783 obf: bootstrap.bum._ewu
    method_2491(): number[] | null {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bum._ewv
    method_2627(): number[] | null {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bum._ewx
    method_2473(): number {
        return this.#field_8;
    }

    // 783 obf: bootstrap.bum._ewy
    method_2475(): number {
        return this.#field_9;
    }

    // 783 obf: bootstrap.bum._exa
    method_2474(): number[] | null {
        return this.#field_10;
    }

    // 783 obf: bootstrap.bum._exb
    method_2476(): number[] | null {
        return this.#field_11;
    }
}
