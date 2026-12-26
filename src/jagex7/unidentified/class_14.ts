import type { Packet } from '../bytepacking/Packet';
import { class_60 } from './class_60';

// 780 obf: bootstrap.bdk
export class class_14 {
    readonly #field_1: class_60[] | null = null;

    // 780 obf: bootstrap.bdk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('775 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_60>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_69();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_60({
                        id: var7,
                        field_3785: var8,
                        method_3461: var10,
                        method_1936: var12,
                        field_3786: var11
                    });
                }
            } else {
                throw new Error('774 ' + var4);
            }
        }
    }

    // 780 obf: bootstrap.bdk._evs
    method_3406(arg0: number): class_60 {
        return this.#field_1![arg0];
    }

    // 780 obf: bootstrap.bdk._evt
    method_3813(): number {
        return this.#field_1!.length;
    }
}
