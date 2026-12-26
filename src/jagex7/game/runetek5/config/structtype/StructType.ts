import type { Packet } from '../../../../bytepacking/Packet';

// 855 obf: bootstrap.bxs
export class StructType {
    #field_3: Record<number, string | number> | null = null;

    // 855 obf: bootstrap.bxs.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1013 ');
        }
    }

    // 855 obf: bootstrap.bxs.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1014 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7981(arg0, var1);
        }
    }

    // 855 obf: bootstrap.bxs.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.bxs._hbh
    method_2003(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7981(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_661();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
