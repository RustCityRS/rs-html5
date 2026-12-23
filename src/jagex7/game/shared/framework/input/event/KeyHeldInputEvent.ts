// 858 bootstrap.qu (module 252)
import type { Packet } from '../../../../../bytepacking/Packet';
import { Keyboard, type KeyPress } from '../Keyboard';

export class KeyHeldInputEvent {
    readonly keyCodes: number[];

    constructor({ packet }: { packet: Packet }) {
        this.keyCodes = new Array<number>(packet.g1());
        for (let i = 0; i < this.keyCodes.length; i++) {
            this.keyCodes[i] = packet.g1();
        }
    }

    eventOccurred(_mouse: { button: number } | undefined, _keys: readonly KeyPress[], _count: number): boolean {
        for (const keyCode of this.keyCodes) {
            if (!Keyboard.member3103(keyCode)) {
                return false;
            }
        }
        return true;
    }
}
