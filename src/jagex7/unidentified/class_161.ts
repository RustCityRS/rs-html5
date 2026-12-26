import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import { class_105 } from './class_105';
import { class_76 } from './class_76';

// 780 obf: bootstrap.vu.c
// 780 obf: bootstrap.vu
export class class_161 {
    // 780 obf: bootstrap.vu.a
    static #field_6671: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
    };

    // 780 obf: bootstrap.vu.b
    static readonly #field_6672 = new Array<undefined>(class_105.field_3671);

    // 780 obf: bootstrap.vu.f
    static #field_6673 = 0;

    private constructor() {}

    // 780 obf: bootstrap.vu._vfd
    static method_3771(arg0: number): undefined {
        return class_161.#field_6672[arg0];
    }

    // 780 obf: bootstrap.vu._vfe
    static method_2782(): number {
        return class_161.#field_6673;
    }

    // 780 obf: bootstrap.vu.e
    // 780 obf: bootstrap.vu._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
    }): void {
        class_161.#field_6671 = arg0;
    }

    // 780 obf: bootstrap.vu._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < class_161.#field_6672.length; var1++) {
            class_161.#field_6672[var1] = undefined;
        }
    }

    // 780 obf: bootstrap.vu._bue
    static method_1124(arg0: Packet): void {
        const var1 = arg0.g1();
        if (arg0.g1() === 0) {
            (class_161.#field_6672[var1] as class_76 | undefined) = new class_76({
                field_4088: true
            });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            (class_161.#field_6672[var1] as class_76 | undefined) = new class_76({
                data: arg0
            });
        }
        class_161.#field_6673 = class_161.#field_6671.field_1459.method_1480();
    }
}
