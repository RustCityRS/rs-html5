// 858 bootstrap.cbr (module 250)
import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard, type KeyPress } from '../Keyboard';

export class MouseInputEvent {
    private readonly button: number;
    private readonly keyCodes: number[];

    constructor({ packet }: { packet: Packet }) {
        this.button = packet.g1();
        packet.g1();
        this.keyCodes = new Array<number>(packet.g1());
        for (let i = 0; i < this.keyCodes.length; i++) {
            this.keyCodes[i] = packet.g1();
        }
    }

    eventOccurred(mouse: { button: number } | undefined, _keys?: readonly KeyPress[], _count?: number): boolean {
        if (mouse === undefined) {
            return this.button === -1;
        }
        if (this.button !== mouse.button) {
            return false;
        }
        for (const keyCode of this.keyCodes) {
            if (!Keyboard.member3103(keyCode)) {
                return false;
            }
        }
        return true;
    }
}
