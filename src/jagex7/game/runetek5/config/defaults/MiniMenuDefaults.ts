import type { Packet } from '../../../../bytepacking/Packet';
import { InputEventFactory } from '../../../shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../../../shared/framework/input/event/KeyHeldInputEvent';

// 858 obf: bootstrap.tw
export class MiniMenuDefaults {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_8: number | undefined;
    readonly #field_9: number | null = null;

    // 858 obf: bootstrap.tw.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1057 ');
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
                throw new Error('1056 ' + var13);
            }
        }
    }

    // 858 obf: bootstrap.tw._gbl
    method_2655(): unknown {
        return this.#field_1;
    }

    // 858 obf: bootstrap.tw._gbm
    method_2656(): unknown {
        return this.#field_2;
    }

    // 858 obf: bootstrap.tw._gbn
    method_2657(): unknown {
        return this.#field_3;
    }

    // 858 obf: bootstrap.tw._gbp
    method_2654(): unknown {
        return this.#field_4;
    }

    // 858 obf: bootstrap.tw._gbr
    method_2569(): number | undefined {
        return this.#field_8;
    }

    // 858 obf: bootstrap.tw._gbs
    method_2570(): number | null {
        return this.#field_9;
    }
}
