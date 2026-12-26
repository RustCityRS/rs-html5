import type { Packet } from '../../../../bytepacking/Packet';
// 780 obf: bootstrap.qf
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 780 obf: bootstrap.qf.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('654 ');
        }
    }

    // 780 obf: bootstrap.qf.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.qf._bdx
    method_2094(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.qf._bdz
    method_2095(): unknown[] | null {
        return this.#field_5;
    }

    // 780 obf: bootstrap.qf._bea
    method_2096(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 780 obf: bootstrap.qf.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('655 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7599(arg0, var1);
        }
    }

    #method_7599(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_69();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_69();
                this.#field_6[var1] = arg0.method_69();
            }
        }
    }
}
