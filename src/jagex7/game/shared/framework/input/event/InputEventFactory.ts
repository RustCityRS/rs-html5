// 858 bootstrap.cbn (module 254)
import { InputEventType } from './InputEventType';
import { MouseInputEvent } from './MouseInputEvent';
import { KeyPressInputEvent } from './KeyPressInputEvent';
import { KeyHeldInputEvent } from './KeyHeldInputEvent';
export const InputEventFactory = {} as { member3116: typeof b };
const b = function (packet) {
    const c = packet.g1();
    if (c === InputEventType.MOUSE) {
        return MouseInputEvent({
            packet: packet
        });
    } else if (c === InputEventType.KEYPRESS) {
        return KeyPressInputEvent({
            packet: packet
        });
    } else if (c === InputEventType.KEYHELD) {
        return KeyHeldInputEvent({
            packet: packet
        });
    }
};
InputEventFactory.member3116 = b;
