import type { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.blx.a
// 858 obf: bootstrap.blx
export class SkyBoxType {
    #field_3 = -1;
    #field_4: number[] | null = null;
    #field_5 = -1;
    #field_6 = 0;
    #field_7: number | undefined;
    #field_8: number | undefined;

    // 858 obf: bootstrap.blx.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1147 ');
        }
    }

    // 858 obf: bootstrap.blx._iib
    method_697(): number | undefined {
        return this.#field_8;
    }

    // 858 obf: bootstrap.blx.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1148 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_6730(arg0, var1);
        }
    }

    #method_6730(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g2();
        } else if (arg1 === 2) {
            this.#field_4 = new Array<number>(arg0.g1());
            for (let var1 = 0; var1 < this.#field_4.length; var1++) {
                this.#field_4[var1] = arg0.g2();
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.g1();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.g1();
        } else if (arg1 === 5) {
            this.#field_7 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.#field_8 = arg0.gSmart2or4null();
        }
    }
}
