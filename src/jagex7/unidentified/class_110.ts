import type { Packet } from '../bytepacking/Packet';
import { class_92 } from './class_92';

// 855 obf: bootstrap.sv
export class class_110 {
    readonly #field_1: class_92[] | null = null;

    // 855 obf: bootstrap.sv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('947 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_92>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_142();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_92({
                        id: var7,
                        field_3047: var8,
                        method_2795: var10,
                        method_1347: var12,
                        field_3048: var11
                    });
                }
            } else {
                throw new Error('946 ' + var4);
            }
        }
    }

    // 855 obf: bootstrap.sv._exb
    method_3543(arg0: number): class_92 {
        return this.#field_1![arg0];
    }

    // 855 obf: bootstrap.sv._exd
    method_3544(): number {
        return this.#field_1!.length;
    }
}
