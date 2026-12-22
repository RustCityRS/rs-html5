// 858 bootstrap.ue (module 297)
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';
export function StreamingSoundResource(n, h, k, g, b) {
    const i = {} as {
        member3636: () => number;
        getData: (q?: any) => any;
        member3656: () => any;
        member3657: () => any;
        member3651: () => boolean;
        member2776: () => number;
        member3658: () => any;
        updateData: () => void;
    };
    let d = SoundResourceState.member3631;
    i.member3636 = function () {
        return d;
    };
    let file;
    i.getData = function (q) {
        let o = q;
        if (o === 0) {
            o = k;
        }
        file = n.getFile(h, o, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file === null || file === undefined) {
            return file;
        }
        return file.data;
    };
    i.member3656 = function () {
        return undefined;
    };
    const e = 0;
    i.member3657 = function () {
        const o = SoundInstance(g);
        o.member3303(i);
        return o;
    };
    i.member3651 = function () {
        return true;
    };
    i.member2776 = function () {
        return AudioChannelConstants.member3010;
    };
    i.member3658 = function () {
        return k;
    };
    i.updateData = function () {
        m();
    };
    var m = function () {
        if (d === SoundResourceState.member3631) {
            c();
            d = SoundResourceState.member3632;
            if (b !== undefined) {
                b(i, i.member3656(), k, true);
            }
        }
    };
    var c = function () {};
    return i;
}
