// 858 bootstrap.bki (module 235)
import type { AnimFrame } from '../../../../graphics/runetek5/AnimFrame';
import { Skeleton } from '../../../../graphics/runetek7/animation/Skeleton';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { SeqGroupType } from './SeqGroupType';
import type { SeqTypeList } from './SeqTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { getConfigParam, readParams, type ConfigParams } from '../ConfigDecode';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { SequenceConstants } from '../../animation/SequenceConstants';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { BuildAnimationMain } from '../../assetbuilder/jobs/buildanimation/BuildAnimationMain';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';

const b = true;

export class SeqType {
    readonly member2869: LRUCache<Animation>;
    readonly member2870: LRUCache<BuildAnimationMain>;
    readonly myID: number;
    readonly myList: SeqTypeList;

    member2872: SeqGroupType | null | undefined;
    member1995: number[] | null = null;
    member2873: number[] | null = null;
    member2236: number[] | null = null;
    member2874: number = -1;
    member2875: number[][] | null = null;
    loop: number = -1;
    priority: number = 5;
    member2876: number = -1;
    member2877: number = -1;
    member2878: number = 99;
    member2879: number = 0;
    member2880: number = -1;
    member2881: number = -1;
    member2882: number = 2;
    member2883: boolean = false;
    member2884: number[] | null = null;
    member2885: number[] | null = null;
    member2886: number[] | null = null;
    member2887: number = -1;
    params: ConfigParams | null = null;

    constructor(id: number, list: SeqTypeList) {
        this.member2869 = new LRUCache<Animation>({
            cacheSize: 16
        });
        this.member2870 = new LRUCache<BuildAnimationMain>({
            cacheSize: 2
        });
        this.myID = id;
        this.myList = list;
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

    member2905(e: number) {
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

    decode(packet: Packet): null | undefined {
        while (true) {
            const c = packet.g1();
            if (c === undefined) {
                throw new Error('1324 ');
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

    decodeNext(packet: Packet, t: number): null | undefined {
        let j: number;
        let i: number;
        let o: number;

        if (t === 1) {
            j = packet.g2();
            this.member2236 = new Array(j);
            for (i = 0; i < j; i++) {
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
            let s: number;
            if (t === 12) {
                s = packet.g1();
            } else {
                s = packet.g2();
            }
            this.member2873 = new Array(s);
            for (o = 0; o < s; o++) {
                this.member2873[o] = packet.g2();
            }
            for (o = 0; o < s; o++) {
                this.member2873[o] = (packet.g2() << 16) | this.member2873[o];
            }
        } else if (t === 13) {
            const v = packet.g2();
            this.member2875 = new Array(v);
            for (let u = 0; u < v; u++) {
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
                for (let u = 0; u < this.member2884.length; u++) {
                    this.member2884[u] = 255;
                }
            }
            let c: number;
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
                for (let u = 0; u < this.member2875.length; u++) {
                    this.member2885[u] = this.member2886[u] = 256;
                }
            }
            let u: number;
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
            this.params = readParams(packet, this.params);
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

    member2910(o: typeof AssetBuilder, t: number, e: number, s: Model | Skeleton) {
        let i: Animation | null;
        let m;
        let h: AnimFrame | null;

        const g = this.member2869.find(e);
        if (g !== null) {
            return g;
        }
        if (this.member2874 !== -1) {
            if (!(s instanceof Skeleton)) {
                return null;
            }
            i = AnimationManager.member2142(this.member2874, s);
            if (i === null) {
                return null;
            }
            this.member2869.put(i, 1, e);
            return i;
        } else {
            if (s instanceof Skeleton || this.member1995 === null) {
                return AnimationManager.member2134();
            }
            if (!b) {
                if (!this.member2911()) {
                    return null;
                }
                m = new Array(this.member1995.length);
                for (let d = 0; d < this.member1995.length; d++) {
                    h = this.myList.member2912(this.member1995[d]);
                    m[d] = h;
                }
                s.member2233();
                i = AnimationManager.member2144(m, this.member2236, s);
                return i;
            } else {
                const c = this.member2870.find(e);
                if (c === null) {
                    this.member2870.clean(100);
                    if (this.member2870.getRemaining() > 0) {
                        if (!this.member2911()) {
                            return null;
                        }
                        m = new Array(this.member1995.length);
                        const q: ArrayBuffer[] = [];
                        for (let d = 0; d < this.member1995.length; d++) {
                            h = this.myList.member2912(this.member1995[d]);
                            if (h !== undefined) {
                                m[d] = h.serialize(q);
                            }
                        }
                        const r: ArrayBuffer[] = [];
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
                        i = AnimationManager.member2134();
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

    getParam(id: number, fallback: number): number {
        return getConfigParam(this.params, id, fallback);
    }

    getStringParam(id: number, fallback: string): string {
        return getConfigParam(this.params, id, fallback);
    }
}
