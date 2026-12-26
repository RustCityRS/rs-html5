import type { Packet } from '../bytepacking/Packet';
import type { TransmissionManager } from '../client/network/TransmissionManager';
import { class_71 } from './class_71';
import { class_91 } from './class_91';

// 831 obf: bootstrap.bdd.d
// 831 obf: bootstrap.bdd
export class class_15 {
    // 831 obf: bootstrap.bdd.a
    static #field_5614: {
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
    };

    // 831 obf: bootstrap.bdd.b
    static readonly #field_5615 = new Array<undefined>(class_71.field_2471);

    private constructor() {}

    // 831 obf: bootstrap.bdd._wuc
    static method_2026(arg0: number): undefined {
        return class_15.#field_5615[arg0];
    }

    // 831 obf: bootstrap.bdd.e
    // 831 obf: bootstrap.bdd._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
    }): void {
        class_15.#field_5614 = arg0;
    }

    // 831 obf: bootstrap.bdd._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < class_15.#field_5615.length; var1++) {
            class_15.#field_5615[var1] = undefined;
        }
    }

    // 831 obf: bootstrap.bdd._bvb
    static method_1177(arg0: Packet): void {
        const var1 = arg0.g1();
        if (arg0.g1() === 0) {
            (class_15.#field_5615[var1] as class_91 | undefined) = new class_91({
                field_2484: true
            });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            (class_15.#field_5615[var1] as class_91 | undefined) = new class_91({
                data: arg0
            });
        }
        class_15.#field_5614.field_2485.method_2025();
    }
}
