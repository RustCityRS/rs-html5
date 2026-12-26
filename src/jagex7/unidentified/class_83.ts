import type { Packet } from '../bytepacking/Packet';
import { InputEventFactory } from '../game/shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../game/shared/framework/input/event/KeyHeldInputEvent';

// 854 obf: bootstrap.cn
export class class_83 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_8: number | undefined;
    readonly #field_9: number | null = null;

    // 854 obf: bootstrap.cn.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1193 ');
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
                throw new Error('1192 ' + var13);
            }
        }
    }

    // 854 obf: bootstrap.cn._gcf
    method_2975(): unknown {
        return this.#field_1;
    }

    // 854 obf: bootstrap.cn._gch
    method_2976(): unknown {
        return this.#field_2;
    }

    // 854 obf: bootstrap.cn._gcj
    method_2977(): unknown {
        return this.#field_3;
    }

    // 854 obf: bootstrap.cn._gcl
    method_2978(): unknown {
        return this.#field_4;
    }

    // 854 obf: bootstrap.cn._gcm
    method_2979(): number | undefined {
        return this.#field_8;
    }

    // 854 obf: bootstrap.cn._gcn
    method_2980(): number | null {
        return this.#field_9;
    }
}
