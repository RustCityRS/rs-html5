import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import { class_6 } from './class_6';
import { class_33 } from './class_33';

// 783 obf: bootstrap.dg.d
// 783 obf: bootstrap.dg
export class class_101 {
    // 783 obf: bootstrap.dg.c
    static #field_6449: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
    };

    // 783 obf: bootstrap.dg.b
    static readonly #field_6450 = new Array<undefined>(class_33.field_3930);

    // 783 obf: bootstrap.dg.e
    static #field_6451 = 0;

    private constructor() {}

    // 783 obf: bootstrap.dg._vgk
    static method_3790(arg0: number): undefined {
        return class_101.#field_6450[arg0];
    }

    // 783 obf: bootstrap.dg._vgm
    static method_3605(): number {
        return class_101.#field_6451;
    }

    // 783 obf: bootstrap.dg.f
    // 783 obf: bootstrap.dg._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
    }): void {
        class_101.#field_6449 = arg0;
    }

    // 783 obf: bootstrap.dg._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < class_101.#field_6450.length; var1++) {
            class_101.#field_6450[var1] = undefined;
        }
    }

    // 783 obf: bootstrap.dg._bty
    static method_740(arg0: Packet): void {
        const var1 = arg0.g1();
        if (arg0.g1() === 0) {
            (class_101.#field_6450[var1] as class_6 | undefined) = new class_6({
                field_3385: true
            });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            (class_101.#field_6450[var1] as class_6 | undefined) = new class_6({
                data: arg0
            });
        }
        class_101.#field_6451 = class_101.#field_6449.field_1693.method_1746();
    }
}
