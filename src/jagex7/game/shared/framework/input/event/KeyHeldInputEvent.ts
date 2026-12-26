import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 822 obf: bootstrap.bmp
export class KeyHeldInputEvent {
    readonly #field_1: number[];

    // 822 obf: bootstrap.bmp.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('1605 ');
        }
        const var2 = arg0.packet.g1();
        this.#field_1 = new Array<number>(var2);
        for (let var3 = 0; var3 < var2; var3++) {
            this.#field_1[var3] = arg0.packet.g1();
        }
    }

    // 822 mapped synthetic member
    eventOccurred(): boolean {
        return this.#field_1.every(Keyboard.isKeyHeld);
    }
}
