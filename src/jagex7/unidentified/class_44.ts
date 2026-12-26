import type { Packet } from '../bytepacking/Packet';
import { class_71 } from './class_71';

// 789 obf: bootstrap.biz
export class class_44 {
    readonly #field_1: class_71[] | null = null;

    // 789 obf: bootstrap.biz.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('589 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_71>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_46();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_71({
                        id: var7,
                        field_3185: var8,
                        method_2770: var10,
                        method_1942: var12,
                        field_3186: var11
                    });
                }
            } else {
                throw new Error('588 ' + var4);
            }
        }
    }

    // 789 obf: bootstrap.biz._exe
    method_2792(arg0: number): class_71 {
        return this.#field_1![arg0];
    }

    // 789 obf: bootstrap.biz._exf
    method_2793(): number {
        return this.#field_1!.length;
    }
}
