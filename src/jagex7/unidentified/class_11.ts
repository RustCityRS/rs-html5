import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import { class_126 } from './class_126';
import { class_56 } from './class_56';

// 822 obf: bootstrap.bdm.d
// 822 obf: bootstrap.bdm
export class class_11 {
    // 822 obf: bootstrap.bdm.b
    static #field_6323: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
    };

    // 822 obf: bootstrap.bdm.c
    static readonly #field_6324 = new Array<undefined>(class_126.field_3591);

    // 822 obf: bootstrap.bdm.e
    static #field_6325 = 0;

    private constructor() {}

    // 822 obf: bootstrap.bdm._wkl
    static method_3507(arg0: number): undefined {
        return class_11.#field_6324[arg0];
    }

    // 822 obf: bootstrap.bdm._wkm
    static method_3370(): number {
        return class_11.#field_6325;
    }

    // 822 obf: bootstrap.bdm.g
    // 822 obf: bootstrap.bdm._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
    }): void {
        class_11.#field_6323 = arg0;
    }

    // 822 obf: bootstrap.bdm._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < class_11.#field_6324.length; var1++) {
            class_11.#field_6324[var1] = undefined;
        }
    }

    // 822 obf: bootstrap.bdm._bul
    static method_1316(arg0: Packet): void {
        const var1 = arg0.g1();
        if (arg0.g1() === 0) {
            (class_11.#field_6324[var1] as class_56 | undefined) = new class_56({
                field_3604: true
            });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            (class_11.#field_6324[var1] as class_56 | undefined) = new class_56({
                data: arg0
            });
        }
        class_11.#field_6325 = class_11.#field_6323.field_1612.method_1681();
    }
}
