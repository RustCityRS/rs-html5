// 858 bootstrap.bmz (module 721)
import { PointLightAnimation } from '../../scene/PointLightAnimation';
export function LightType(k) {
    const e = {} as {
        getFunction: () => number;
        getOffset: () => number;
        getAmplitude: () => number;
        getFrequency: () => number;
        decode: typeof b;
    };
    let c;
    let g = -1;
    if (k.myID !== undefined && k.myList !== undefined) {
        g = k.myID;
        c = k.myList;
    } else {
        throw new Error('1752 ');
    }
    let h = PointLightAnimation.member4589;
    e.getFunction = function () {
        return h;
    };
    let d = 0;
    e.getOffset = function () {
        return d;
    };
    let j = 2048;
    e.getAmplitude = function () {
        return j;
    };
    let i = 2048;
    e.getFrequency = function () {
        return i;
    };
    const b = function (packet) {
        while (true) {
            const m = packet.g1();
            if (m === undefined) {
                throw new Error('1753 ');
                break;
            }
            if (m === 0) {
                break;
            }
            a(packet, m);
        }
    };
    e.decode = b;
    var a = function (packet, m) {
        if (m === 1) {
            h = packet.g1();
        } else if (m === 2) {
            i = packet.g2();
        } else if (m === 3) {
            j = packet.g2();
        } else if (m === 4) {
            d = packet.g2s();
        }
    };
    k = undefined;
    return e;
}
