import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 831 obf: bootstrap.bgx
export class KeyHeldInputEvent {
    readonly #field_1: number[];

    // 831 obf: bootstrap.bgx.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._eib
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('867 ');
        }
        const var2 = arg0.packet.g1();
        this.#field_1 = new Array<number>(var2);
        for (let var3 = 0; var3 < var2; var3++) {
            this.#field_1[var3] = arg0.packet.g1();
        }
    }

    // 831 mapped synthetic member
    eventOccurred(): boolean {
        return this.#field_1.every(Keyboard.isKeyHeld);
    }
}
