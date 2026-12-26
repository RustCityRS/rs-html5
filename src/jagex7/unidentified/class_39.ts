import type { Packet } from '../bytepacking/Packet';
import { InputEventFactory } from '../game/shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../game/shared/framework/input/event/KeyHeldInputEvent';

// 780 obf: bootstrap.bjf
export class class_39 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_8: number | undefined;
    readonly #field_9: number | null = null;

    // 780 obf: bootstrap.bjf.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('811 ');
        }
        let var5 = undefined;
        let var6 = undefined;
        let var7 = undefined;

        const var12 = arg0.data;
        while (true) {
            const var13 = var12.g1();
            if (var13 === 0) {
                break;
            } else if (var13 === 1) {
                this.#field_1 = InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 2) {
                this.#field_2 = InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 3) {
                this.#field_3 = InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 4) {
                this.#field_4 = InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 5) {
                var5 = new KeyHeldInputEvent({ packet: var12 });
            } else if (var13 === 6) {
                var6 = new KeyHeldInputEvent({ packet: var12 });
            } else if (var13 === 7) {
                var7 = new KeyHeldInputEvent({ packet: var12 });
            } else if (var13 === 8) {
                InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 9) {
                InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 10) {
                InputEventFactory.decodeInputEvent(var12);
            } else if (var13 === 11) {
            } else if (var13 === 12) {
                this.#field_8 = var12.g4();
            } else if (var13 === 13) {
                this.#field_9 = var12.g4();
            } else {
                throw new Error('810 ' + var13);
            }
        }
    }

    // 780 obf: bootstrap.bjf._fyd
    method_3584(): unknown {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bjf._fye
    method_3585(): unknown {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bjf._fyf
    method_3586(): unknown {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bjf._fyg
    method_3587(): unknown {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bjf._fyh
    method_3588(): number | undefined {
        return this.#field_8;
    }

    // 780 obf: bootstrap.bjf._fyi
    method_3589(): number | null {
        return this.#field_9;
    }
}
