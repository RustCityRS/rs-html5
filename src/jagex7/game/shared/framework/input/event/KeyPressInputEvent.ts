import type { Packet } from '../../../../../bytepacking/Packet';
// 855 obf: bootstrap.bnm
export class KeyPressInputEvent {
    readonly #field_1: number;
    readonly #field_2: number;

    // 855 obf: bootstrap.bnm.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._eem
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('821 ');
        }
        this.#field_1 = arg0.packet.g1();
        this.#field_2 = arg0.packet.g1();
    }

    // 855 mapped synthetic member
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
