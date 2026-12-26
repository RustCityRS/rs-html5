import type { Packet } from '../bytepacking/Packet';
import { class_97 } from './class_97';

// 831 obf: bootstrap.bot
export class class_45 {
    readonly #field_1: class_97[] | null = null;

    // 831 obf: bootstrap.bot.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('156 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                const var5 = var3.g1();
                this.#field_1 = new Array<class_97>(var5);
                for (let var6 = 0; var6 < var5; var6++) {
                    const var7 = var3.g1();
                    const var8 = var3.method_226();
                    const var9 = var3.g1();
                    const var10 = (var9 & 1) !== 0;
                    let var11 = 0;
                    if ((var9 & 2) !== 0) {
                        var11 = var3.g1();
                    }
                    const var12 = var3.g1() === 1;
                    this.#field_1[var7] = new class_97({
                        id: var7,
                        field_4046: var8,
                        method_3286: var10,
                        method_2472: var12,
                        field_4047: var11
                    });
                }
            } else {
                throw new Error('155 ' + var4);
            }
        }
    }

    // 831 obf: bootstrap.bot._faz
    method_3294(arg0: number): class_97 {
        return this.#field_1![arg0];
    }

    // 831 obf: bootstrap.bot._fbb
    method_3293(): number {
        return this.#field_1!.length;
    }
}
