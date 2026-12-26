import type { Packet } from '../../../../bytepacking/Packet';

// 780 obf: bootstrap.btw
export class StructType {
    #field_3: Record<number, string | number> | null = null;

    // 780 obf: bootstrap.btw.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('837 ');
        }
    }

    // 780 obf: bootstrap.btw.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('838 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7621(arg0, var1);
        }
    }

    // 780 obf: bootstrap.btw.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.btw._guv
    method_1805(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7621(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_315();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
