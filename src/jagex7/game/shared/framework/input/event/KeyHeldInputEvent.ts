import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 780 obf: bootstrap.tg
export class KeyHeldInputEvent {
    readonly #field_1: number[];

    // 780 obf: bootstrap.tg.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._ecy
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('1462 ');
        }
        const var2 = arg0.packet.g1();
        this.#field_1 = new Array<number>(var2);
        for (let var3 = 0; var3 < var2; var3++) {
            this.#field_1[var3] = arg0.packet.g1();
        }
    }

    // 780 mapped synthetic member
    eventOccurred(): boolean {
        return this.#field_1.every(Keyboard.isKeyHeld);
    }
}
