import type { Packet } from '../../../../bytepacking/Packet';
// 822 obf: bootstrap.kz
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 822 obf: bootstrap.kz.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('763 ');
        }
    }

    // 822 obf: bootstrap.kz.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.kz._bes
    method_3708(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.kz._bet
    method_3709(): unknown[] | null {
        return this.#field_5;
    }

    // 822 obf: bootstrap.kz._bev
    method_3710(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 822 obf: bootstrap.kz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('764 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7943(arg0, var1);
        }
    }

    #method_7943(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_116();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_116();
                this.#field_6[var1] = arg0.method_116();
            }
        }
    }
}
