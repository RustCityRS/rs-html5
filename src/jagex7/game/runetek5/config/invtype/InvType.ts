import type { Packet } from '../../../../bytepacking/Packet';
// 789 obf: bootstrap.bma
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 789 obf: bootstrap.bma.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('468 ');
        }
    }

    // 789 obf: bootstrap.bma.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bma._bdh
    method_2899(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bma._bdi
    method_2900(): unknown[] | null {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bma._bdj
    method_2901(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 789 obf: bootstrap.bma.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('469 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7745(arg0, var1);
        }
    }

    #method_7745(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_46();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_46();
                this.#field_6[var1] = arg0.method_46();
            }
        }
    }
}
