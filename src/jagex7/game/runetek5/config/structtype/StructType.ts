import type { Packet } from '../../../../bytepacking/Packet';

// 789 obf: bootstrap.oo
export class StructType {
    #field_3: Record<number, string | number> | null = null;

    // 789 obf: bootstrap.oo.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('651 ');
        }
    }

    // 789 obf: bootstrap.oo.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('652 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7787(arg0, var1);
        }
    }

    // 789 obf: bootstrap.oo.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.oo._gwq
    method_2390(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7787(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_305();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
