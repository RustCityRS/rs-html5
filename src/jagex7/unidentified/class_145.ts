import type { Packet } from '../bytepacking/Packet';
import { InputEventFactory } from '../game/shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../game/shared/framework/input/event/KeyHeldInputEvent';

// 783 obf: bootstrap.rw
export class class_145 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_8: number | undefined;
    readonly #field_9: number | null = null;

    // 783 obf: bootstrap.rw.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1087 ');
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
                throw new Error('1086 ' + var13);
            }
        }
    }

    // 783 obf: bootstrap.rw._fxy
    method_2615(): unknown {
        return this.#field_1;
    }

    // 783 obf: bootstrap.rw._fxz
    method_2616(): unknown {
        return this.#field_2;
    }

    // 783 obf: bootstrap.rw._fya
    method_2617(): unknown {
        return this.#field_3;
    }

    // 783 obf: bootstrap.rw._fyb
    method_2618(): unknown {
        return this.#field_4;
    }

    // 783 obf: bootstrap.rw._fyc
    method_2561(): number | undefined {
        return this.#field_8;
    }

    // 783 obf: bootstrap.rw._fye
    method_2562(): number | null {
        return this.#field_9;
    }
}
