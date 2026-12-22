// 858 f.eir, bootstrap.bjq (module 191)
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Skeleton } from './Skeleton';
export class AnimationManager {
    static member2134() {
        return a;
    }
    static member2135() {
        return g;
    }
    static member2136() {
        return j;
    }
    static member2137() {
        return h;
    }
    static member2138() {
        return e;
    }
    static member2139(k) {
        e = k;
    }
    static init(client) {
        js5ResourceProvider = client.js5ResourceProvider;
        d = client.member2140;
        b = client.member2141;
        const o = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let k = 0; k < AnimationConstants.MAX_BONECOUNT; k++) {
            for (let n = 0; n < 12; n++) {
                g[k * 12 + n] = o[n];
            }
        }
    }
    static member2142(o, n) {
        const file = js5ResourceProvider.getFile(b, o, 0, Js5FetchPriority.member841, Priority.LOW);
        if (file === null) {
            return null;
        }
        const animation = new Animation(AnimationManager, undefined, undefined, undefined, file, n);
        return animation;
    }
    static member2143(m) {
        const file = js5ResourceProvider.getFile(d, m, 0, Js5FetchPriority.member841, Priority.LOW);
        if (file === null) {
            return null;
        }
        const n = Skeleton({
            data: file
        });
        return n;
    }
    static member2144(m, n, k) {
        return new Animation(AnimationManager, m, n, k);
    }
}
var js5ResourceProvider;
var d;
var b;
var a = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);
var g = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);
var j = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
var h = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);
var e = true;
