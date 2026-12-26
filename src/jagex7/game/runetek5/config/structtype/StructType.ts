import type { Packet } from '../../../../bytepacking/Packet';

// 854 obf: bootstrap.bnd
export class StructType {
    #field_3: Record<number, string | number> | null = null;

    // 854 obf: bootstrap.bnd.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1222 ');
        }
    }

    // 854 obf: bootstrap.bnd.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1223 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7931(arg0, var1);
        }
    }

    // 854 obf: bootstrap.bnd.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.bnd._hax
    method_2068(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7931(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_111();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
