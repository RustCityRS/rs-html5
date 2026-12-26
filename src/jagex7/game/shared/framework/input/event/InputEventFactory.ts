import type { Packet } from '../../../../../bytepacking/Packet';
import { InputEventType } from './InputEventType';
import { KeyHeldInputEvent } from './KeyHeldInputEvent';
import { KeyPressInputEvent } from './KeyPressInputEvent';
import { MouseInputEvent } from './MouseInputEvent';

// 789 obf: bootstrap.bug.b
// 789 obf: bootstrap.bug
export class InputEventFactory {
    private constructor() {}

    // 789 obf: bootstrap.bug._pke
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
