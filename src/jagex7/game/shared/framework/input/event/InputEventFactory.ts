import type { Packet } from '../../../../../bytepacking/Packet';
import { InputEventType } from './InputEventType';
import { KeyHeldInputEvent } from './KeyHeldInputEvent';
import { KeyPressInputEvent } from './KeyPressInputEvent';
import { MouseInputEvent } from './MouseInputEvent';

// 855 obf: bootstrap.qe.a
// 855 obf: bootstrap.qe
export class InputEventFactory {
    private constructor() {}

    // 855 obf: bootstrap.qe._qbl
    static decodeInputEvent(arg0: Packet): unknown {
        const var1 = arg0.g1();
        if (var1 === InputEventType.MOUSE) {
            return new MouseInputEvent({ packet: arg0 });
        } else if (var1 === InputEventType.KEYPRESS) {
            return new KeyPressInputEvent({ packet: arg0 });
        } else if (var1 === InputEventType.KEYHELD) {
            return new KeyHeldInputEvent({ packet: arg0 });
        }
    }
}
