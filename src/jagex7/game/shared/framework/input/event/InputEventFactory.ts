import type { Packet } from '../../../../../bytepacking/Packet';
import { InputEventType } from './InputEventType';
import { KeyHeldInputEvent } from './KeyHeldInputEvent';
import { KeyPressInputEvent } from './KeyPressInputEvent';
import { MouseInputEvent } from './MouseInputEvent';

// 854 obf: bootstrap.od.b
// 854 obf: bootstrap.od
export class InputEventFactory {
    private constructor() {}

    // 854 obf: bootstrap.od._qat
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
