import type { Packet } from '../bytepacking/Packet';
import { class_76 } from './class_76';

// 822 obf: bootstrap.bbn
export class class_2 {
    readonly #field_1: class_76[] | null = null;

    // 822 obf: bootstrap.bbn.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('893 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_76>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_116();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_76({
                        id: var7,
                        field_3327: var8,
                        method_2289: var10,
                        method_2006: var12,
                        field_3328: var11
                    });
                }
            } else {
                throw new Error('892 ' + var4);
            }
        }
    }

    // 822 obf: bootstrap.bbn._fau
    method_2938(arg0: number): class_76 {
        return this.#field_1![arg0];
    }

    // 822 obf: bootstrap.bbn._faw
    method_2937(): number {
        return this.#field_1!.length;
    }
}
