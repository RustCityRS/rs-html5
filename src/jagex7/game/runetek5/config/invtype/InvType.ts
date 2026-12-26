import type { Packet } from '../../../../bytepacking/Packet';
// 855 obf: bootstrap.bzz
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 855 obf: bootstrap.bzz.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('811 ');
        }
    }

    // 855 obf: bootstrap.bzz.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bzz._bef
    method_3682(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bzz._beh
    method_3681(): unknown[] | null {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bzz._bei
    method_3683(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 855 obf: bootstrap.bzz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('812 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7962(arg0, var1);
        }
    }

    #method_7962(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_142();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_142();
                this.#field_6[var1] = arg0.method_142();
            }
        }
    }
}
