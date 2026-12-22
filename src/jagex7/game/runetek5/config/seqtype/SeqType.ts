// 858 bootstrap.bki (module 235)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { SequenceConstants } from '../../animation/SequenceConstants';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { BuildAnimationMain } from '../../assetbuilder/jobs/buildanimation/BuildAnimationMain';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
const b = true;
export class SeqType {
    declare member2869: LRUCache;
    declare member2870: LRUCache;
    declare myID: any;
    declare myList: any;
    declare member2872: any;
    declare member1995: any[];
    declare member2873: any[];
    declare member2236: any[];
    declare member2874: number;
    declare member2875: any[];
    declare loop: number;
    declare priority: number;
    declare member2876: number;
    declare member2877: number;
    declare member2878: number;
    declare member2879: number;
    declare member2880: number;
    declare member2881: number;
    declare member2882: number;
    declare member2883: boolean;
    declare member2884: any[];
    declare member2885: any[];
    declare member2886: any[];
    declare member2887: number;
    declare params: any;
    constructor(myID, myList) {
        this.member2869 = new LRUCache({
            cacheSize: 16
        });
        this.member2870 = new LRUCache({
            cacheSize: 2
        });
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('1323 ');
        }
        this.member2872 = undefined;
        this.member1995 = null;
        this.member2873 = null;
        this.member2236 = null;
        this.member2874 = -1;
        this.member2875 = null;
        this.loop = -1;
        this.priority = 5;
        this.member2876 = -1;
        this.member2877 = -1;
        this.member2878 = 99;
        this.member2879 = 0;
        this.member2880 = -1;
        this.member2881 = -1;
        this.member2882 = 2;
        this.member2883 = false;
        this.member2884 = null;
        this.member2885 = null;
        this.member2886 = null;
        this.member2887 = -1;
        this.params = null;
    }
    getID() {
        return this.myID;
    }
    member2888() {
        return this.member2872;
    }
    member2889() {
        return this.member1995;
    }
    member2890() {
        return this.member2873;
    }
    member2891() {
        return this.member2236;
    }
    member2892() {
        return this.member2879;
    }
    member2893() {
        return this.member2874;
    }
    member2894(): Float32Array | undefined {
        return this.member2872?.member2894();
    }
    member2896() {
        return this.member2875;
    }
    member2897() {
        return this.loop;
    }
    getPriority() {
        return this.priority;
    }
    member2898() {
        return this.member2876;
    }
    member2899() {
        return this.member2877;
    }
    member2900() {
        return this.member2878;
    }
    member2901() {
        return this.member2880;
    }
    member2902() {
        return this.member2881;
    }
    member2903() {
        return this.member2882;
    }
    member2904() {
        return this.member2884;
    }
    member2905(e) {
        if (
            this.member2885 === null ||
            this.member2885 === undefined ||
            this.member2886 === null ||
            this.member2886 === undefined ||
            (this.member2885.length <= e && this.member2886.length <= e)
        ) {
            return 255;
        }
        const g = this.member2885[e];
        const c = this.member2886[e];
        const h = c - g;
        const d = g + Math.floor(Math.random() * h);
        return d;
    }
    member2906() {
        return this.member2887;
    }
    decode(packet) {
        while (true) {
            const c = packet.g1();
            if (c === undefined) {
                throw new Error('1324 ');
                break;
            }
            if (c === 0) {
                break;
            }
            if (this.decodeNext(packet, c) === null) {
                return null;
            }
        }
        return undefined;
    }
    decodeNext(packet, t) {
        if (t === 1) {
            var j = packet.g2();
            this.member2236 = new Array(j);
            for (var i = 0; i < j; i++) {
                this.member2236[i] = packet.g2();
            }
            this.member1995 = new Array(j);
            for (i = 0; i < j; i++) {
                this.member1995[i] = packet.g2();
            }
            for (i = 0; i < j; i++) {
                this.member1995[i] = (packet.g2() << 16) | this.member1995[i];
            }
        } else if (t === 2) {
            this.loop = packet.g2();
        } else if (t === 3) {
            const r = packet.gSmart1or2();
            for (let k = 0; k < r; k++) {
                packet.gSmart1or2();
            }
        } else if (t === 5) {
            this.priority = packet.g1();
        } else if (t === 6) {
            this.member2876 = packet.g2();
        } else if (t === 7) {
            this.member2877 = packet.g2();
        } else if (t === 8) {
            this.member2878 = packet.g1();
        } else if (t === 9) {
            this.member2880 = packet.g1();
        } else if (t === 10) {
            this.member2881 = packet.g1();
        } else if (t === 11) {
            this.member2882 = packet.g1();
        } else if (t === 12 || t === 112) {
            var s;
            if (t === 12) {
                s = packet.g1();
            } else {
                s = packet.g2();
            }
            this.member2873 = new Array(s);
            for (var o = 0; o < s; o++) {
                this.member2873[o] = packet.g2();
            }
            for (o = 0; o < s; o++) {
                this.member2873[o] = (packet.g2() << 16) | this.member2873[o];
            }
        } else if (t === 13) {
            const v = packet.g2();
            this.member2875 = new Array(v);
            for (var u: any = 0; u < v; u++) {
                j = packet.g1();
                if (j > 0) {
                    this.member2875[u] = new Array(j);
                    this.member2875[u][0] = packet.g3();
                    for (let q = 1; q < j; q++) {
                        this.member2875[u][q] = packet.g2();
                    }
                }
            }
        } else if (t === 14 || t === 15 || t === 16) {
        } else if (t === 18) {
            this.member2883 = true;
        } else if (t === 19 || t === 119) {
            if (this.member2884 === null) {
                this.member2884 = new Array(this.member2875.length);
                for (var u: any = 0; u < this.member2884.length; u++) {
                    this.member2884[u] = 255;
                }
            }
            var c;
            if (t === 19) {
                c = packet.g1();
            } else {
                c = packet.g2();
            }
            this.member2884[c] = packet.g1();
        } else if (t === 20 || t === 120) {
            if (this.member2885 === null) {
                this.member2885 = new Array(this.member2875.length);
                this.member2886 = new Array(this.member2875.length);
                for (var u: any = 0; u < this.member2875.length; u++) {
                    this.member2885[u] = this.member2886[u] = 256;
                }
            }
            var u: any;
            if (t === 20) {
                u = packet.g1();
            } else {
                u = packet.g2();
            }
            this.member2885[u] = packet.g2();
            this.member2886[u] = packet.g2();
        } else if (t === 22) {
            this.member2887 = packet.g1();
        } else if (t === 23) {
            this.member2874 = packet.g2();
        } else if (t === 24) {
            const e = packet.g2();
            this.member2872 = this.myList.getSeqGroupTypeList().list(e);
            if (this.member2872 === null) {
                return null;
            }
        } else if (t === 249) {
            const x = packet.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let m = 0; m < x; m++) {
                const g = packet.g1() === 1;
                const d = packet.g3();
                if (g) {
                    this.params[d] = packet.gjstr();
                } else {
                    this.params[d] = packet.g4s();
                }
            }
        }
        return undefined;
    }
    postDecode() {
        if (this.member2880 === -1) {
            if (this.member2872 !== undefined && this.member2872.member2894() !== undefined) {
                this.member2880 = SequenceConstants.member2818;
            } else {
                this.member2880 = SequenceConstants.member2816;
            }
        }
        if (this.member2881 === -1) {
            if (this.member2872 !== undefined && this.member2872.member2894() !== undefined) {
                this.member2881 = SequenceConstants.member2822;
            } else {
                this.member2881 = SequenceConstants.member2820;
            }
        }
        if (this.member2236 !== null) {
            for (let c = 0; c < this.member2236.length; c++) {
                this.member2879 += this.member2236[c];
            }
        }
    }
    member2910(o, t, e, s) {
        if (s === null) {
            throw new Error('1325 ');
        }
        const g = this.member2869.find(e);
        if (g !== null) {
            return g;
        }
        if (this.member2874 !== -1) {
            var i = AnimationManager.member2142(this.member2874, s);
            if (i === null) {
                return null;
            }
            this.member2869.put(i, 1, e);
            return i;
        } else {
            if (this.member1995 === null) {
                return AnimationManager.member2134();
            }
            if (!b) {
                if (!this.member2911()) {
                    return null;
                }
                var m = new Array(this.member1995.length);
                for (var d = 0; d < this.member1995.length; d++) {
                    var h = this.myList.member2912(this.member1995[d]);
                    m[d] = h;
                }
                s.member2233();
                var i = AnimationManager.member2144(m, this.member2236, s);
                return i;
            } else {
                const c = this.member2870.find(e);
                if (c === null) {
                    this.member2870.clean(100);
                    if (this.member2870.getRemaining() > 0) {
                        if (!this.member2911()) {
                            return null;
                        }
                        var m = new Array(this.member1995.length);
                        const q = [];
                        for (var d = 0; d < this.member1995.length; d++) {
                            var h = this.myList.member2912(this.member1995[d]);
                            if (h !== undefined) {
                                m[d] = h.serialize(q);
                            }
                        }
                        const r = [];
                        const u = s.serialize(true, r);
                        const buildAnimationMain = new BuildAnimationMain(t, u, r, m, q, this.member2236, this.loop);
                        if (o.member2913(buildAnimationMain)) {
                            this.member2870.put(buildAnimationMain, 1, e);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const status = c.getStatus();
                    if (!status.member2834) {
                        return null;
                    } else {
                        this.member2870.remove(e);
                        if (!status.member2838) {
                            return null;
                        }
                        const k = c.member2868();
                        var i = AnimationManager.member2134();
                        if (k !== null) {
                            i = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, undefined, k);
                            this.member2869.put(i, 1, e);
                        }
                        return i;
                    }
                }
            }
        }
    }
    member2911() {
        if (this.member1995 === null) {
            return true;
        }
        let c = true;
        for (let d = 0; d < this.member1995.length; d++) {
            if (this.myList.member2914(this.member1995[d] >>> 16) === null) {
                c = false;
            }
        }
        return c;
    }
    getParam(e, d) {
        if (this.params === null) {
            return d;
        }
        const c = this.params[e];
        if (c === undefined) {
            return d;
        } else {
            return c;
        }
    }
    member2915(e, d) {
        if (this.params === null) {
            return d;
        }
        const c = this.params[e];
        if (c === undefined) {
            return d;
        } else {
            return c;
        }
    }
}
