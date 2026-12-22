// 858 bootstrap.cbr (module 250)
import { Keyboard } from '../Keyboard';
export function MouseInputEvent(m) {
    const e = {} as { eventOccurred: (r?: any, o?: any, q?: any) => boolean };
    const a = -1;
    const j = 0;
    const c = 1;
    const k = 2;
    let d;
    let h;
    let i;
    if (m.packet !== undefined) {
        d = m.packet.g1();
        h = m.packet.g1();
        const b = m.packet.g1();
        i = new Array(b);
        for (let g = 0; g < b; g++) {
            i[g] = m.packet.g1();
        }
    } else {
        throw new Error('1016 ');
    }
    e.eventOccurred = function (r, o, q) {
        if (r === undefined) {
            if (d !== a) {
                return false;
            }
        } else {
            if (d !== r.button) {
                return false;
            }
            for (let n = 0; n < i.length; n++) {
                if (!Keyboard.member3103(i[n])) {
                    return false;
                }
            }
        }
        return true;
    };
    m = undefined;
    return e;
}
