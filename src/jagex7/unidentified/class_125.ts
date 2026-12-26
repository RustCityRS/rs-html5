import type { Packet } from '../bytepacking/Packet';
import { class_26 } from './class_26';

// 854 obf: bootstrap.zy
export class class_125 {
    readonly #field_1: class_26[] | null = null;

    // 854 obf: bootstrap.zy.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1156 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_26>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_112();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_26({
                        id: var7,
                        field_3399: var8,
                        method_2803: var10,
                        method_1557: var12,
                        field_3400: var11
                    });
                }
            } else {
                throw new Error('1155 ' + var4);
            }
        }
    }

    // 854 obf: bootstrap.zy._exz
    method_2811(arg0: number): class_26 {
        return this.#field_1![arg0];
    }

    // 854 obf: bootstrap.zy._eya
    method_2810(): number {
        return this.#field_1!.length;
    }
}
