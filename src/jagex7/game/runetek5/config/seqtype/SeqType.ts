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
    readonly animationCache: LRUCache<Animation>;
    readonly buildRequests: LRUCache<BuildAnimationMain>;
    readonly myID: number;
    readonly myList: SeqTypeList;

    seqGroup: SeqGroupType | null | undefined;
    frameIds: number[] | null = null;
    secondaryFrameIds: number[] | null = null;
    frameLengths: number[] | null = null;
    seqGroupId: number = -1;
    frameSounds: number[][] | null = null;
    loop: number = -1;
    priority: number = 5;
    mainHand: number = -1;
    offHand: number = -1;
    maxLoops: number = 99;
    member2879: number = 0;
    precedenceAnimating: number = -1;
    precedenceWalking: number = -1;
    restartMode: number = 2;
    member2883: boolean = false;
    soundVolumes: number[] | null = null;
    minSoundRates: number[] | null = null;
    maxSoundRates: number[] | null = null;
    member2887: number = -1;
    params: ConfigParams | null = null;

    constructor(id: number, list: SeqTypeList) {
        this.animationCache = new LRUCache<Animation>({
            cacheSize: 16
        });
        this.buildRequests = new LRUCache<BuildAnimationMain>({
            cacheSize: 2
        });
        this.myID = id;
        this.myList = list;
    }

    getID() {
        return this.myID;
    }

    getSeqGroup() {
        return this.seqGroup;
    }

    getFrameIds() {
        return this.frameIds;
    }

    getSecondaryFrameIds() {
        return this.secondaryFrameIds;
    }

    getFrameLengths() {
        return this.frameLengths;
    }

    member2892() {
        return this.member2879;
    }

    getSeqGroupId() {
        return this.seqGroupId;
    }

    member2894(): Float32Array | undefined {
        return this.seqGroup?.member2894();
    }

    getFrameSounds() {
        return this.frameSounds;
    }

    getLoop() {
        return this.loop;
    }

    getPriority() {
        return this.priority;
    }

    getMainHand() {
        return this.mainHand;
    }

    getOffHand() {
        return this.offHand;
    }

    getMaxLoops() {
        return this.maxLoops;
    }

    getPrecedenceAnimating() {
        return this.precedenceAnimating;
    }

    getPrecedenceWalking() {
        return this.precedenceWalking;
    }

    getRestartMode() {
        return this.restartMode;
    }

    getSoundVolumes() {
        return this.soundVolumes;
    }

    member2905(e: number) {
        if (
            this.minSoundRates === null ||
            this.minSoundRates === undefined ||
            this.maxSoundRates === null ||
            this.maxSoundRates === undefined ||
            (this.minSoundRates.length <= e && this.maxSoundRates.length <= e)
        ) {
            return 255;
        }
        const g = this.minSoundRates[e];
        const c = this.maxSoundRates[e];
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
            this.frameLengths = new Array(j);
            for (i = 0; i < j; i++) {
                this.frameLengths[i] = packet.g2();
            }
            this.frameIds = new Array(j);
            for (i = 0; i < j; i++) {
                this.frameIds[i] = packet.g2();
            }
            for (i = 0; i < j; i++) {
                this.frameIds[i] = (packet.g2() << 16) | this.frameIds[i];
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
            this.mainHand = packet.g2();
        } else if (t === 7) {
            this.offHand = packet.g2();
        } else if (t === 8) {
            this.maxLoops = packet.g1();
        } else if (t === 9) {
            this.precedenceAnimating = packet.g1();
        } else if (t === 10) {
            this.precedenceWalking = packet.g1();
        } else if (t === 11) {
            this.restartMode = packet.g1();
        } else if (t === 12 || t === 112) {
            let s: number;
            if (t === 12) {
                s = packet.g1();
            } else {
                s = packet.g2();
            }
            this.secondaryFrameIds = new Array(s);
            for (o = 0; o < s; o++) {
                this.secondaryFrameIds[o] = packet.g2();
            }
            for (o = 0; o < s; o++) {
                this.secondaryFrameIds[o] = (packet.g2() << 16) | this.secondaryFrameIds[o];
            }
        } else if (t === 13) {
            const v = packet.g2();
            this.frameSounds = new Array(v);
            for (let u = 0; u < v; u++) {
                j = packet.g1();
                if (j > 0) {
                    this.frameSounds[u] = new Array(j);
                    this.frameSounds[u][0] = packet.g3();
                    for (let q = 1; q < j; q++) {
                        this.frameSounds[u][q] = packet.g2();
                    }
                }
            }
        } else if (t === 14 || t === 15 || t === 16) {
        } else if (t === 18) {
            this.member2883 = true;
        } else if (t === 19 || t === 119) {
            if (this.soundVolumes === null) {
                this.soundVolumes = new Array(this.frameSounds.length);
                for (let u = 0; u < this.soundVolumes.length; u++) {
                    this.soundVolumes[u] = 255;
                }
            }
            let c: number;
            if (t === 19) {
                c = packet.g1();
            } else {
                c = packet.g2();
            }
            this.soundVolumes[c] = packet.g1();
        } else if (t === 20 || t === 120) {
            if (this.minSoundRates === null) {
                this.minSoundRates = new Array(this.frameSounds.length);
                this.maxSoundRates = new Array(this.frameSounds.length);
                for (let u = 0; u < this.frameSounds.length; u++) {
                    this.minSoundRates[u] = this.maxSoundRates[u] = 256;
                }
            }
            let u: number;
            if (t === 20) {
                u = packet.g1();
            } else {
                u = packet.g2();
            }
            this.minSoundRates[u] = packet.g2();
            this.maxSoundRates[u] = packet.g2();
        } else if (t === 22) {
            this.member2887 = packet.g1();
        } else if (t === 23) {
            this.seqGroupId = packet.g2();
        } else if (t === 24) {
            const e = packet.g2();
            this.seqGroup = this.myList.getSeqGroupTypeList().list(e);
            if (this.seqGroup === null) {
                return null;
            }
        } else if (t === 249) {
            this.params = readParams(packet, this.params);
        }
        return undefined;
    }

    postDecode() {
        if (this.precedenceAnimating === -1) {
            if (this.seqGroup !== undefined && this.seqGroup.member2894() !== undefined) {
                this.precedenceAnimating = SequenceConstants.member2818;
            } else {
                this.precedenceAnimating = SequenceConstants.member2816;
            }
        }
        if (this.precedenceWalking === -1) {
            if (this.seqGroup !== undefined && this.seqGroup.member2894() !== undefined) {
                this.precedenceWalking = SequenceConstants.member2822;
            } else {
                this.precedenceWalking = SequenceConstants.member2820;
            }
        }
        if (this.frameLengths !== null) {
            for (let c = 0; c < this.frameLengths.length; c++) {
                this.member2879 += this.frameLengths[c];
            }
        }
    }

    member2910(o: typeof AssetBuilder, t: number, e: number, s: Model | Skeleton) {
        let i: Animation | null;
        let m;
        let h: AnimFrame | null;

        const g = this.animationCache.find(e);
        if (g !== null) {
            return g;
        }
        if (this.seqGroupId !== -1) {
            if (!(s instanceof Skeleton)) {
                return null;
            }
            i = AnimationManager.member2142(this.seqGroupId, s);
            if (i === null) {
                return null;
            }
            this.animationCache.put(i, 1, e);
            return i;
        } else {
            if (s instanceof Skeleton || this.frameIds === null) {
                return AnimationManager.member2134();
            }
            if (!b) {
                if (!this.member2911()) {
                    return null;
                }
                m = new Array(this.frameIds.length);
                for (let d = 0; d < this.frameIds.length; d++) {
                    h = this.myList.member2912(this.frameIds[d]);
                    m[d] = h;
                }
                s.member2233();
                i = AnimationManager.member2144(m, this.frameLengths, s);
                return i;
            } else {
                const c = this.buildRequests.find(e);
                if (c === null) {
                    this.buildRequests.clean(100);
                    if (this.buildRequests.getRemaining() > 0) {
                        if (!this.member2911()) {
                            return null;
                        }
                        m = new Array(this.frameIds.length);
                        const q: ArrayBuffer[] = [];
                        for (let d = 0; d < this.frameIds.length; d++) {
                            h = this.myList.member2912(this.frameIds[d]);
                            if (h !== undefined) {
                                m[d] = h.serialize(q);
                            }
                        }
                        const r: ArrayBuffer[] = [];
                        const u = s.serialize(true, r);
                        const buildAnimationMain = new BuildAnimationMain(t, u, r, m, q, this.frameLengths, this.loop);
                        if (o.member2913(buildAnimationMain)) {
                            this.buildRequests.put(buildAnimationMain, 1, e);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const status = c.getStatus();
                    if (!status.completed) {
                        return null;
                    } else {
                        this.buildRequests.remove(e);
                        if (!status.successful) {
                            return null;
                        }
                        const k = c.getResult();
                        i = AnimationManager.member2134();
                        if (k !== null) {
                            i = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, undefined, k);
                            this.animationCache.put(i, 1, e);
                        }
                        return i;
                    }
                }
            }
        }
    }

    member2911() {
        if (this.frameIds === null) {
            return true;
        }
        let c = true;
        for (let d = 0; d < this.frameIds.length; d++) {
            if (this.myList.member2914(this.frameIds[d] >>> 16) === null) {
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
