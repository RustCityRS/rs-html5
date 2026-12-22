// 858 bootstrap.tw (module 762)
import { InputEventFactory } from '../../../shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../../../shared/framework/input/event/KeyHeldInputEvent';
export function MiniMenuDefaults(m) {
    const g = {} as {
        member9725: () => any;
        member9726: () => any;
        member9727: () => any;
        member9723: () => any;
        member9473: () => any;
        member9474: () => any;
    };
    let b = undefined;
    g.member9725 = function () {
        return b;
    };
    let e = undefined;
    g.member9726 = function () {
        return e;
    };
    let i = undefined;
    g.member9727 = function () {
        return i;
    };
    let j = undefined;
    g.member9723 = function () {
        return j;
    };
    let d = undefined;
    let h = undefined;
    let q = undefined;
    let o = undefined;
    g.member9473 = function () {
        return o;
    };
    let a = null;
    g.member9474 = function () {
        return a;
    };
    let k = undefined;
    if (m.data !== undefined) {
        const packet = m.data;
        while (true) {
            const n = packet.g1();
            if (n === 0) {
                break;
            } else if (n === 1) {
                b = InputEventFactory.member3116(packet);
            } else if (n === 2) {
                e = InputEventFactory.member3116(packet);
            } else if (n === 3) {
                i = InputEventFactory.member3116(packet);
            } else if (n === 4) {
                j = InputEventFactory.member3116(packet);
            } else if (n === 5) {
                d = KeyHeldInputEvent({
                    packet: packet
                });
            } else if (n === 6) {
                h = KeyHeldInputEvent({
                    packet: packet
                });
            } else if (n === 7) {
                q = KeyHeldInputEvent({
                    packet: packet
                });
            } else if (n === 8) {
                InputEventFactory.member3116(packet);
            } else if (n === 9) {
                InputEventFactory.member3116(packet);
            } else if (n === 10) {
                InputEventFactory.member3116(packet);
            } else if (n === 11) {
                k = true;
            } else if (n === 12) {
                o = packet.g4();
            } else if (n === 13) {
                a = packet.g4();
            } else {
                throw new Error('1056 ' + n);
            }
        }
    } else {
        throw new Error('1057 ');
    }
    m = undefined;
    return g;
}
