import type { Packet } from '../../../../bytepacking/Packet';

// 783 obf: bootstrap.nk
export class StructType {
    #field_3: Record<number, string | number> | null = null;

    // 783 obf: bootstrap.nk.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1113 ');
        }
    }

    // 783 obf: bootstrap.nk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1114 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7574(arg0, var1);
        }
    }

    // 783 obf: bootstrap.nk.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.nk._gum
    method_1764(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7574(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_190();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
