import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 855 obf: bootstrap.bgv
export class KeyHeldInputEvent {
    readonly #field_1: number[];

    // 855 obf: bootstrap.bgv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._eem
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('1675 ');
        }
        const var2 = arg0.packet.g1();
        this.#field_1 = new Array<number>(var2);
        for (let var3 = 0; var3 < var2; var3++) {
            this.#field_1[var3] = arg0.packet.g1();
        }
    }

    // 855 mapped synthetic member
    eventOccurred(): boolean {
        return this.#field_1.every(Keyboard.isKeyHeld);
    }
}
