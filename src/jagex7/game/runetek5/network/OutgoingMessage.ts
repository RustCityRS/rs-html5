// 858 bootstrap.bdd (module 405)
import { Packet } from '../../../bytepacking/Packet';
export function OutgoingMessage(b?: any) {
    const d = {} as { member4751: () => any; member4752: (i?: any) => void; packet: any; setup: typeof a };
    let e;
    let g;
    let h;
    let c;
    d.member4751 = function () {
        return c;
    };
    d.member4752 = function (i) {
        c = i;
    };
    const a = function (k, j, i) {
        e = k;
        g = j;
        if (g === -1) {
            h = new Packet(260, undefined, i);
        } else if (g === -2) {
            h = new Packet(10000, undefined, i);
        } else if (g <= 18) {
            h = new Packet(20, undefined, i);
        } else if (g <= 98) {
            h = new Packet(100, undefined, i);
        } else {
            h = new Packet(260, undefined, i);
        }
        d.packet = h;
        c = 0;
        if (i !== undefined) {
            h.p1enc(e);
        } else {
            h.p1(e);
        }
    };
    d.setup = a;
    b = undefined;
    return d;
}
