import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import { class_57 } from './class_57';
import { class_5 } from './class_5';

// 789 obf: bootstrap.bcq.c
// 789 obf: bootstrap.bcq
export class class_13 {
    // 789 obf: bootstrap.bcq.b
    static #field_6131: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
    };

    // 789 obf: bootstrap.bcq.a
    static readonly #field_6132 = new Array<undefined>(class_5.field_3739);

    // 789 obf: bootstrap.bcq.e
    static #field_6133 = 0;

    private constructor() {}

    // 789 obf: bootstrap.bcq._vty
    static method_3403(arg0: number): undefined {
        return class_13.#field_6132[arg0];
    }

    // 789 obf: bootstrap.bcq._vua
    static method_3404(): number {
        return class_13.#field_6133;
    }

    // 789 obf: bootstrap.bcq.d
    // 789 obf: bootstrap.bcq._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
    }): void {
        class_13.#field_6131 = arg0;
    }

    // 789 obf: bootstrap.bcq._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < class_13.#field_6132.length; var1++) {
            class_13.#field_6132[var1] = undefined;
        }
    }

    // 789 obf: bootstrap.bcq._buh
    static method_1086(arg0: Packet): void {
        const var1 = arg0.g1();
        if (arg0.g1() === 0) {
            (class_13.#field_6132[var1] as class_57 | undefined) = new class_57({
                field_3738: true
            });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            (class_13.#field_6132[var1] as class_57 | undefined) = new class_57({
                data: arg0
            });
        }
        class_13.#field_6133 = class_13.#field_6131.field_1482.method_1492();
    }
}
