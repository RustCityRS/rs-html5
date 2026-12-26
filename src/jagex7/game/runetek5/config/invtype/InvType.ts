import type { Packet } from '../../../../bytepacking/Packet';
// 854 obf: bootstrap.bgs
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: unknown[] | null = null;
    #field_6: unknown[] | null = null;

    // 854 obf: bootstrap.bgs.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1020 ');
        }
    }

    // 854 obf: bootstrap.bgs.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bgs._bej
    method_3573(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bgs._bek
    method_3572(): unknown[] | null {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bgs._bem
    method_3574(arg0: number): unknown {
        return this.#field_6![arg0];
    }

    // 854 obf: bootstrap.bgs.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1021 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7991(arg0, var1);
        }
    }

    #method_7991(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.method_112();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<unknown>(this.#field_4);
            this.#field_6 = new Array<unknown>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.method_112();
                this.#field_6[var1] = arg0.method_112();
            }
        }
    }
}
