import type { Packet } from '../../../../bytepacking/Packet';
// 831 obf: bootstrap.bgv
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 831 obf: bootstrap.bgv.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('25 ');
        }
    }

    // 831 obf: bootstrap.bgv.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bgv._bfe
    method_3351(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bgv._bfg
    method_3352(): unknown[] | null {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bgv._bfi
    method_3353(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 831 obf: bootstrap.bgv.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('26 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7928(arg0, var1);
        }
    }

    #method_7928(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_226();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_226();
                this.#field_6[var1] = arg0.method_226();
            }
        }
    }
}
