// 858 bootstrap.cbn (module 254)
import type { Packet } from '../../../../../bytepacking/Packet';
import { InputEventType } from './InputEventType';
import { MouseInputEvent } from './MouseInputEvent';
import { KeyPressInputEvent } from './KeyPressInputEvent';
import { KeyHeldInputEvent } from './KeyHeldInputEvent';

export type InputEventBinding = MouseInputEvent | KeyHeldInputEvent | KeyPressInputEvent;

export class InputEventFactory {
    static member3116(packet: Packet): InputEventBinding | undefined {
        const inputType = packet.g1();
        if (inputType === InputEventType.MOUSE) {
            return new MouseInputEvent({ packet });
        } else if (inputType === InputEventType.KEYPRESS) {
            return new KeyPressInputEvent({ packet });
        } else if (inputType === InputEventType.KEYHELD) {
            return new KeyHeldInputEvent({ packet });
        }
    }
}
