import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard } from '../Keyboard';

// 822 obf: bootstrap.bbc
export class MouseInputEvent {
    readonly #field_1 = -1;
    readonly #field_5: number;
    readonly #field_6: number[];

    // 822 obf: bootstrap.bbc.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }) {
        if (arg0.packet === undefined) {
            throw new Error('889 ');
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

    // 822 obf: bootstrap.bbc.eventOccurred
    eventOccurred(
        arg0?: {
            // 822 obf: bootstrap.button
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
