// 858 bootstrap.btk (module 315)
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
export function BufferedSoundResource(q, b, o, h, c) {
    const i = {} as {
        member3636: () => number;
        getData: () => any;
        member3656: typeof n;
        member3657: typeof g;
        member3651: () => boolean;
        member2776: () => number;
        member3658: () => any;
        updateData: () => void;
        member3331: (s?: any, r?: any) => void;
        member3301: (r?: any) => any;
        member3750: () => number;
        member3751: (s?: any) => number;
    };
    const k = [];
    let e = SoundResourceState.member3631;
    i.member3636 = function () {
        return e;
    };
    let file;
    i.getData = function () {
        if (file !== null && file !== undefined) {
            return file.data;
        } else {
            return undefined;
        }
    };
    const n = function () {
        if (file !== null && file !== undefined && file.data !== undefined && file.data !== null) {
            return file.data.byteLength;
        } else {
            return undefined;
        }
    };
    i.member3656 = n;
    const g = function () {
        const r = SoundInstance(h);
        r.member3303(i);
        return r;
    };
    i.member3657 = g;
    i.member3651 = function () {
        return false;
    };
    i.member2776 = function () {
        return AudioChannelConstants.member3010;
    };
    i.member3658 = function () {
        return o;
    };
    i.updateData = function () {
        m();
    };
    var m = function () {
        if (e === SoundResourceState.member3631) {
            file = q.getFile(b, o, 0, Js5FetchPriority.member841, Priority.LOW);
            if (file === undefined) {
                e = SoundResourceState.member3276;
                return;
            }
            if (file !== null) {
                d();
                e = SoundResourceState.member3632;
                if (c !== undefined) {
                    c(i, n(), o, false);
                }
            }
        }
    };
    i.member3331 = function (s, r) {
        if (k.length <= s || k[s] === null) {
            k.push(r);
        }
    };
    i.member3301 = function (r) {
        if (k.length > r) {
            return k[r];
        }
        return undefined;
    };
    i.member3750 = function () {
        let s = 0;
        for (let r = 0; r < k.length; r++) {
            s += k[r].length * k[r].sampleRate * k[r].numberOfChannels * 2;
        }
        return s;
    };
    i.member3751 = function (s) {
        if (k.length <= s) {
            return undefined;
        }
        const r = k[s].length * k[s].sampleRate * k[s].numberOfChannels * 2;
        return r;
    };
    var d = function () {};
    return i;
}
