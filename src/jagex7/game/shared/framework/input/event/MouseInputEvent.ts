import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 783 obf: bootstrap.bax
export class MouseInputEvent {
    readonly #field_1 = -1;
    readonly #field_5: number;
    readonly #field_6: number[];

    // 783 obf: bootstrap.bax.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._eci
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('1046 ');
        }
        const var2 = 0;
        const var3 = 1;
        const var4 = 2;

        this.#field_5 = arg0.packet.g1();
        const var7 = arg0.packet.g1();
        const var8 = arg0.packet.g1();
        this.#field_6 = new Array<number>(var8);
        for (let var9 = 0; var9 < var8; var9++) {
            this.#field_6[var9] = arg0.packet.g1();
        }
    }

    // 783 obf: bootstrap.bax.eventOccurred
    eventOccurred(
        arg0?: {
            // 783 obf: bootstrap.button
            button: number;
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean {
        if (arg0 === undefined) {
            if (this.#field_5 !== this.#field_1) {
                return false;
            }
        } else {
            if (this.#field_5 !== arg0.button) {
                return false;
            }
            for (let var1_2 = 0; var1_2 < this.#field_6.length; var1_2++) {
                if (!Keyboard.isKeyHeld(this.#field_6[var1_2])) {
                    return false;
                }
            }
        }
        return true;
    }
}
