import type { Packet } from '../bytepacking/Packet';
import { class_99 } from './class_99';

// 783 obf: bootstrap.bkc
export class class_38 {
    readonly #field_1: class_99[] | null = null;

    // 783 obf: bootstrap.bkc.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1051 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_99>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_171();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_99({
                        id: var7,
                        field_3047: var8,
                        method_2585: var10,
                        method_1864: var12,
                        field_3048: var11
                    });
                }
            } else {
                throw new Error('1050 ' + var4);
            }
        }
    }

    // 783 obf: bootstrap.bkc._evd
    method_1920(arg0: number): class_99 {
        return this.#field_1![arg0];
    }

    // 783 obf: bootstrap.bkc._evf
    method_2593(): number {
        return this.#field_1!.length;
    }
}
