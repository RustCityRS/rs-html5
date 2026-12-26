import type { Packet } from '../bytepacking/Packet';
import { InputEventFactory } from '../game/shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../game/shared/framework/input/event/KeyHeldInputEvent';

// 831 obf: bootstrap.bqr
export class class_52 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_8: number | undefined;
    readonly #field_9: number | null = null;

    // 831 obf: bootstrap.bqr.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('193 ');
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
                throw new Error('192 ' + var13);
            }
        }
    }

    // 831 obf: bootstrap.bqr._gen
    method_3736(): unknown {
        return this.#field_1;
    }

    // 831 obf: bootstrap.bqr._geo
    method_3737(): unknown {
        return this.#field_2;
    }

    // 831 obf: bootstrap.bqr._gep
    method_3738(): unknown {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bqr._ger
    method_3735(): unknown {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bqr._ges
    method_3518(): number | undefined {
        return this.#field_8;
    }

    // 831 obf: bootstrap.bqr._gev
    method_3519(): number | null {
        return this.#field_9;
    }
}
