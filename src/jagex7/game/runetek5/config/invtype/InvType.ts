import type { Packet } from '../../../../bytepacking/Packet';
// 783 obf: bootstrap.ek
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 783 obf: bootstrap.ek.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('930 ');
        }
    }

    // 783 obf: bootstrap.ek.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.ek._bdm
    method_2544(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.ek._bdo
    method_2543(): unknown[] | null {
        return this.#field_5;
    }

    // 783 obf: bootstrap.ek._bdq
    method_2545(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 783 obf: bootstrap.ek.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('931 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7734(arg0, var1);
        }
    }

    #method_7734(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_171();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_171();
                this.#field_6[var1] = arg0.method_171();
            }
        }
    }
}
