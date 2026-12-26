import type { Packet } from '../../../../bytepacking/Packet';

// 783 obf: bootstrap.bec.a
// 783 obf: bootstrap.bec
export class SkyBoxType {
    #field_3 = -1;
    #field_4: unknown[] | null = null;
    #field_5 = -1;
    #field_6 = 0;
    #field_7: number | undefined;
    #field_8: number | undefined;

    // 783 obf: bootstrap.bec.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1173 ');
        }
    }

    // 783 obf: bootstrap.bec._hxh
    method_3063(): number | undefined {
        return this.#field_8;
    }

    // 783 obf: bootstrap.bec.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1174 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7757(arg0, var1);
        }
    }

    #method_7757(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_171();
        } else if (arg1 === 2) {
            this.#field_4 = new Array<unknown>(arg0.g1());
            for (let var1 = 0; var1 < this.#field_4.length; var1++) {
                this.#field_4[var1] = arg0.method_171();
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
