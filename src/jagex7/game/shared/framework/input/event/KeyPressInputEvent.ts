// 858 bootstrap.cak (module 251)
import type { Packet } from '../../../../../bytepacking/Packet';
import type { KeyPress } from '../Keyboard';

const SHIFT = 1;
const ALT = 2;
const CONTROL = 4;

export class KeyPressInputEvent {
    readonly keyCode: number;
    readonly modifiers: number;

    constructor({ packet }: { packet: Packet }) {
        this.keyCode = packet.g1();
        this.modifiers = packet.g1();
    }

    eventOccurred(_mouse: { button: number } | undefined, keys: readonly (KeyPress | null | undefined)[], count: number): boolean {
        for (let i = 0; i < count && i < keys.length; i++) {
            const key = keys[i];
            if (key == null || key.keyCode !== this.keyCode) {
                continue;
            }
            const modifiers = (key.member3113 ? SHIFT : 0) | (key.member3115 ? ALT : 0) | (key.member3114 ? CONTROL : 0);
            if (modifiers === this.modifiers) {
                return true;
            }
        }
        return false;
    }
}
