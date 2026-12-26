import type { Packet } from '../../../../../bytepacking/Packet';
// 789 obf: bootstrap.brm
export class KeyPressInputEvent {
    readonly #field_1: number;
    readonly #field_2: number;

    // 789 obf: bootstrap.brm.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._efg
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('477 ');
        }
        this.#field_1 = arg0.packet.g1();
        this.#field_2 = arg0.packet.g1();
    }

    // 789 mapped synthetic member
    eventOccurred(
        mouse: unknown,
        keys: { keyCode: number; shiftKey: unknown; altKey: unknown; ctrlKey: unknown }[],
        count: number
    ): boolean {
        for (let index = 0; index < count && index < keys.length; index++) {
            const key = keys[index];
            if (key?.keyCode !== this.#field_1) {
                continue;
            }
            const modifiers = (key.shiftKey ? 1 : 0) | (key.altKey ? 2 : 0) | (key.ctrlKey ? 4 : 0);
            if (modifiers === this.#field_2) {
                return true;
            }
        }
        return false;
    }
}
