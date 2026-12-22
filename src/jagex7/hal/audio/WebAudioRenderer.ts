// 858 bootstrap.bxw (module 270)
import { VoiceState } from './VoiceState';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeHandle } from './AudioNodeHandle';
import { AudioNodeType } from './AudioNodeType';
import { AudioNodeList } from './AudioNodeList';
import { PlaybackState } from './PlaybackState';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { VoiceInstance } from './VoiceInstance';
export function WebAudioRenderer(h) {
    const Q = {} as {
        member3345: typeof T;
        member497: typeof ac;
        member3346: typeof R;
        member3347: (al?: any, ak?: any) => any;
        toRotationMat4: (ak?: any) => any;
        createPanner: typeof J;
        createChannelSplitter: typeof b;
        createChannelMerger: typeof q;
        createGain: typeof ae;
        member3349: typeof N;
        member3326: typeof L;
        member3325: typeof H;
        member3328: typeof F;
        member3351: typeof E;
        member3293: typeof A;
        member3286: typeof z;
        member3297: typeof y;
        member3298: typeof x;
        member3273: typeof aa;
        member3271: typeof Z;
        member3261: (ak?: any, ah?: any) => void;
        member3263: typeof Y;
        member3302: typeof X;
        member3352: typeof W;
        member3320: typeof V;
        member3321: typeof U;
        member3310: typeof S;
        member3311: typeof P;
        member3353: typeof O;
        member3312: typeof M;
        member3354: typeof K;
        member3313: typeof I;
        member3315: typeof G;
        member3308: (ai?: any) => number;
        member3355: typeof g;
        decodeAudioData: typeof k;
        member3309: typeof D;
        member3356: typeof C;
        member3254: typeof u;
        member3329: typeof t;
        member3357: typeof e;
        member3358: any;
    };
    let v = false;
    let r = undefined;
    let decodeLimit = 1;
    const active = new Map<ReturnType<typeof VoiceInstance>, ReturnType<typeof AudioDecodeRequest>>();
    const pending: ReturnType<typeof AudioDecodeRequest>[] = [];
    let c;
    let j;
    const T = function () {
        return v;
    };
    Q.member3345 = T;
    // The context may start suspended or be interrupted while the tab is hidden.
    // Always retry inside a gesture, even if an earlier resume is still pending.
    const resumeAudio = (event: Event) => {
        if (!v || document.hidden || r.state === 'running' || r.state === 'closed') return;
        const gesture = event.type === 'pointerdown' || event.type === 'pointerup' || event.type === 'keydown';
        if (!gesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
        void r.resume().catch(() => {}); // A later gesture can retry.
    };
    const listeners = new AbortController();
    const ac = function () {
        listeners.abort();
        v = false;
        pending.length = 0;
        active.clear();
        if (r && r.state !== 'closed') void r.close().catch(() => {});
    };
    Q.member497 = ac;
    const R = function () {
        if (!v) {
            return undefined;
        }
        return j;
    };
    Q.member3346 = R;
    Q.member3347 = function (al, ak) {
        if (!v) {
            return undefined;
        }
        if (ak === undefined || ak === null) {
            return undefined;
        }
        for (let ag = 0; ag < c.length; ag++) {
            if (c[ag].length > 0) {
                const ai = c[ag][0];
                if (ai.member3333() !== al) {
                    continue;
                }
                for (let ah = 0; ah < c[ag].length; ah++) {
                    const aj = c[ag][ah];
                    const am = aj.member3332();
                    if (am === VoiceState.member3277) {
                        aj.member3303(ak);
                        return aj;
                    }
                }
            }
        }
        return undefined;
    };
    Q.toRotationMat4 = function (ak) {
        if (!v) {
            return undefined;
        }
        if (ak === undefined || ak === null) {
            return undefined;
        }
        for (let ag = 0; ag < c.length; ag++) {
            if (c[ag].length > 0) {
                const ai = c[ag][0];
                if (ai.member3333() !== AudioChannelConstants.member3013) {
                    continue;
                }
                for (let ah = 0; ah < c[ag].length; ah++) {
                    const aj = c[ag][ah];
                    const al = aj.member3332();
                    if (al === VoiceState.member3277) {
                        aj.member3303(ak);
                        return aj;
                    }
                }
            }
        }
        return undefined;
    };
    const J = function () {
        if (!v) {
            return undefined;
        }
        const ag = r.createPanner();
        ag.panningModel = 'equalpower';
        return ag;
    };
    Q.createPanner = J;
    const b = function (ag, ah?: any) {
        if (!v) {
            return undefined;
        }
        const ai = r.createChannelSplitter(ag);
        return ai;
    };
    Q.createChannelSplitter = b;
    const q = function (ag, ah?: any) {
        if (!v) {
            return undefined;
        }
        const ai = r.createChannelMerger(ag);
        return ai;
    };
    Q.createChannelMerger = q;
    const ae = function () {
        if (!v) {
            return undefined;
        }
        let ag;
        if (r.createGain !== undefined) {
            ag = r.createGain();
        } else {
            ag = r.createGainNode();
        }
        return ag;
    };
    Q.createGain = ae;
    const N = function () {
        if (!v) {
            return undefined;
        }
        let ag;
        if (r.createBiquadFilter !== undefined) {
            ag = r.createBiquadFilter();
            if (ag !== undefined) {
                ag.type = 'lowpass';
                ag.frequency.value = 22000;
            }
        } else {
            return undefined;
        }
        return ag;
    };
    Q.member3349 = N;
    const ab = function () {
        if (!v) {
            return undefined;
        }
        let ag;
        if (r.createBiquadFilter !== undefined) {
            ag = r.createBiquadFilter();
            if (ag !== undefined) {
                ag.type = 'highpass';
                ag.frequency.value = 0;
            }
        } else {
            return undefined;
        }
        return ag;
    };
    Q.member3349 = N;
    const L = function (at, ax, endTime, av, ak, an, az, am, ai, aj, aw) {
        if (!v) {
            return;
        }
        if (r == null) {
            return null;
        }
        const al = ae();
        al.connect(am.member3258().getNode());
        al.gain.setValueAtTime(ai, u());
        if (aj) {
            var au = J();
            au.connect(al);
        }
        const ap = r.createBufferSource();
        ap.buffer = at;
        ap.connect(aj ? au : al);
        if (ak) {
            ap.loop = true;
            ap.loopStart = an;
            ap.loopEnd = az;
        }
        ap.playbackRate.value = aw;
        if (ap.start !== undefined) {
            ap.start(ax, av);
        } else {
            ap.noteOn(ax);
        }
        ap.member3295 = ax;
        ap.endTime = endTime;
        if (endTime >= 0 && ak) {
            if (ap.stop !== undefined) {
                ap.stop(endTime);
            } else {
                ap.noteOff(endTime);
            }
        }
        const ao = [];
        const ar = AudioNodeHandle(AudioNodeType.member3241, al);
        const ay = AudioNodeHandle(AudioNodeType.member3239, ap);
        ao.push(ar);
        if (aj) {
            const ag = AudioNodeHandle(AudioNodeType.member3240, au);
            ao.push(ag);
        }
        ao.push(ay);
        const ah = AudioNodeList(ao);
        return ah;
    };
    Q.member3326 = L;
    const H = function (aG, ai, aS, ag, aP, ah, aR, at, aE, am, aF, aC, az, ay, aw) {
        if (!v) {
            return;
        }
        if (r === undefined || am === undefined) {
            return undefined;
        }
        const aj = ae();
        const aM = N();
        if (aC) {
            var aA = ab();
            aA.connect(at.member3258().getNode());
            aM.connect(aA);
        } else {
            aM.connect(at.member3258().getNode());
        }
        aj.connect(aM);
        aj.gain.setValueAtTime(aE, u());
        const ak = am.member3324 ? 2 : aG.numberOfChannels;
        const aI = 2;
        am.member3350 = aI;
        const ao = b(aI);
        const an = q(aI);
        const aO = [];
        let aq = 0;
        for (var aQ = 0; aQ < aI; aQ++) {
            const aN = ae();
            ao.connect(aN, aq, 0);
            aN.connect(an, 0, aQ);
            aN.gain.setValueAtTime(0, u());
            aO.push(aN);
            ++aq;
            if (aq >= ak) {
                aq = ak - 1;
            }
        }
        let av = undefined;
        if (am.member3324) {
            av = J();
            av.connect(ao);
        }
        an.connect(aj);
        const ar = r.createBufferSource();
        ar.buffer = aG;
        ar.connect(av !== undefined ? av : ao);
        if (aP) {
            ar.loop = true;
            ar.loopStart = ah;
            ar.loopEnd = aR;
        }
        ar.playbackRate.value = aF;
        ar.member3295 = ai;
        ar.endTime = aS;
        if (ar.start !== undefined) {
            ar.start(ai, ag);
        } else {
            ar.noteOn(ai);
        }
        if (aS >= 0 && aP) {
            if (ar.stop !== undefined) {
                ar.stop(aS);
            } else {
                ar.noteOff(aS);
            }
        }
        const aH = [];
        const al = AudioNodeHandle(AudioNodeType.member3245, aM);
        if (aC) {
            var aJ = AudioNodeHandle(AudioNodeType.member3246, aA);
        }
        const aL = AudioNodeHandle(AudioNodeType.member3241, aj);
        const au = AudioNodeHandle(AudioNodeType.member3239, ar);
        const aB = AudioNodeHandle(AudioNodeType.member3247, ao);
        const ap = AudioNodeHandle(AudioNodeType.member3248, an);
        if (av !== undefined) {
            const ax = AudioNodeHandle(AudioNodeType.member3240, av);
            aH.push(ax);
        }
        for (var aQ = 0; aQ < aI; aQ++) {
            const aK = AudioNodeHandle(AudioNodeType.member3249, aO[aQ]);
            aH.push(aK);
        }
        aH.push(al);
        if (aC) {
            aH.push(aJ);
        }
        aH.push(aL);
        aH.push(aB);
        aH.push(ap);
        aH.push(au);
        const aD = AudioNodeList(aH);
        return aD;
    };
    Q.member3325 = H;
    const F = function (au, aq, al, ak, at, ar) {
        if (!v) {
            return;
        }
        if (r == undefined) {
            return undefined;
        }
        const ap = ae();
        ap.connect(ak.getNode());
        ap.gain.setValueAtTime(at, u());
        if (ar) {
            var ai = J();
            ai.connect(ap);
        }
        let ah;
        if (r.createScriptProcessor !== undefined) {
            ah = r.createScriptProcessor(16384, au, aq);
        } else {
            ah = r.createJavaScriptNode(16384, au, aq);
        }
        ah.onaudioprocess = al;
        ah.connect(ar ? ai : ap);
        const aj = [];
        const ao = AudioNodeHandle(AudioNodeType.member3241, ap);
        var an = AudioNodeHandle(AudioNodeType.member3240, ai);
        const am = AudioNodeHandle(AudioNodeType.member3239, ah);
        aj.push(ao);
        if (ar) {
            var an = AudioNodeHandle(AudioNodeType.member3240, ai);
            aj.push(an);
        }
        aj.push(am);
        const ag = AudioNodeList(aj);
        return ag;
    };
    Q.member3328 = F;
    const E = function (ai, ag) {
        if (!v) {
            return;
        }
        if (ai === undefined) {
            return;
        }
        const node = ai.member3291(AudioNodeType.member3239).getNode();
        if (node !== undefined) {
            if (node.start !== undefined) {
                node.start(ag);
            } else {
                node.noteOn(ag);
            }
        }
    };
    Q.member3351 = E;
    const A = function (ai, ag) {
        if (!v) {
            return;
        }
        if (ai === undefined) {
            return;
        }
        const node = ai.member3291(AudioNodeType.member3239).getNode();
        if (node !== undefined) {
            if (node.stop !== undefined) {
                node.stop(ag);
            } else {
                node.noteOff(ag);
            }
        }
    };
    Q.member3293 = A;
    const z = function (ah) {
        if (!v) {
            return false;
        }
        if (ah === undefined) {
            return false;
        }
        const aj = ah.member3291(AudioNodeType.member3239);
        if (aj === undefined) {
            return false;
        }
        const an = ah.member3291(AudioNodeType.member3241);
        const ao = ah.member3344(AudioNodeType.member3249);
        const ak = aj.getNode().member3323 === PlaybackState.member3285;
        if (an === undefined && (ao === undefined || ao.length <= 0)) {
            return ak;
        }
        let ai = an.getNode().gain.value;
        let al = false;
        for (let am = 0; am < ao.length; am++) {
            const ag = an.getNode().gain.value * ao[am].getNode().gain.value;
            if (ag > ai || al === false) {
                ai = ag;
                al = true;
            }
        }
        return ak && ai > 0.01;
    };
    Q.member3286 = z;
    const y = function (ah) {
        if (!v) {
            return;
        }
        if (ah === undefined) {
            return;
        }
        const ag = ah.member3291(AudioNodeType.member3239);
        return ag === undefined ? true : ag.getNode().member3323 === PlaybackState.FINISHED_STATE;
    };
    Q.member3297 = y;
    const x = function (ah) {
        if (!v) {
            return;
        }
        if (ah === undefined) {
            return;
        }
        const ag = ah.member3291(AudioNodeType.member3239);
        return ag === undefined ? false : ag.getNode().member3323 === PlaybackState.member3285;
    };
    Q.member3298 = x;
    const aa = function (ak) {
        if (!v) {
            return;
        }
        if (r == undefined) {
            return undefined;
        }
        const ai = [];
        const aj = ae();
        let ah = undefined;
        if (ak !== undefined) {
            ah = ak.member3257();
        }
        aj.connect(ah !== undefined ? ah.getNode() : r.destination);
        const ag = AudioNodeHandle(AudioNodeType.member3241, aj);
        ai.push(ag);
        return ai;
    };
    Q.member3273 = aa;
    const Z = function (aj, ah) {
        if (!v) {
            return;
        }
        if (aj !== undefined) {
            let ai = undefined;
            for (let ag = 0; ag < aj.length; ag++) {
                if (aj[ag].member2776() === AudioNodeType.member3241) {
                    ai = aj[ag];
                    break;
                }
            }
            if (ai !== undefined) {
                ai.getNode().gain.setValueAtTime(ah, u());
            }
        }
    };
    Q.member3271 = Z;
    Q.member3261 = function (ak, ah) {
        if (!v) {
            return;
        }
        if (ak !== undefined) {
            let node = undefined;
            node = ak[ak.length - 1].getNode();
            const aj = N();
            node.connect(aj);
            if (ah !== undefined) {
                const ag = ah.member3257();
                aj.connect(ag.getNode());
            } else {
                aj.connect(r.destination);
            }
            const al = AudioNodeHandle(AudioNodeType.member3245, aj);
            ak.push(al);
        }
    };
    const Y = function (aj, ai, ah, ag) {
        aj.getNode().Q.value = ah;
        aj.getNode().frequency.value = ai;
        aj.getNode().gain.value = ag;
    };
    Q.member3263 = Y;
    const X = function (ah, ag, ai) {
        if (!v) {
            return;
        }
        if (ah === undefined || ag === undefined) {
            return;
        }
        const aj = ah.member3291(AudioNodeType.member3241);
        if (aj !== undefined) {
            const ak = aj.member3342();
            if (ak !== ag) {
                if (ai !== undefined && ai > 0) {
                    aj.getNode().gain.linearRampToValueAtTime(ag, u() + ai);
                } else {
                    aj.getNode().gain.setValueAtTime(ag, u());
                }
                aj.member3343(ag);
            }
        }
    };
    Q.member3302 = X;
    const W = function (ag) {
        if (!v) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.member3291(AudioNodeType.member3241);
        if (ah !== undefined) {
            return ah.member3342();
        }
    };
    Q.member3352 = W;
    const V = function (ah, aj, al, ak) {
        if (!v) {
            return;
        }
        if (ah === null || ah === undefined) {
            return;
        }
        const ai = ah.member3344(AudioNodeType.member3245);
        if (ai !== null && ai != undefined) {
            for (let ag = 0; ag < ai.length; ag++) {
                ai[ag].getNode().frequency.value = aj;
                ai[ag].getNode().Q.value = al;
                ai[ag].getNode().gain.value = ak;
            }
        }
    };
    Q.member3320 = V;
    const U = function (ag, ai, ak, aj) {
        if (!v) {
            return;
        }
        if (ag === null || ag === undefined) {
            return;
        }
        const ah = ag.member3291(AudioNodeType.member3246);
        if (ah !== null && ah != undefined) {
            ah.getNode().frequency.value = ai;
            ah.getNode().Q.value = ak;
            ah.getNode().gain.value = aj;
        }
    };
    Q.member3321 = U;
    const S = function (ah, ag) {
        if (!v) {
            return;
        }
        if (ah === null || ah === undefined || ag === null) {
            return;
        }
        const aj = ah.member3291(AudioNodeType.member3240);
        if (aj !== null && aj != undefined) {
            const ai = aj.member3342();
            if (ai != ag) {
                aj.getNode().setPosition(ag[0], ag[1], ag[2]);
                aj.member3343(ag);
            }
        }
    };
    Q.member3310 = S;
    const P = function (ag, aj) {
        if (!v) {
            return;
        }
        if (ag === undefined || aj === undefined) {
            return;
        }
        const ai = ag.member3291(AudioNodeType.member3240);
        if (ai !== undefined) {
            const ah = ai.member3342();
            if (ah !== aj) {
                ai.getNode().setVelocity(aj[0], aj[1], aj[2]);
                ai.member3343(aj);
            }
        }
    };
    Q.member3311 = P;
    const O = function (ag) {
        if (!v) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.member3291(AudioNodeType.member3240);
        if (ah !== undefined && ah !== undefined) {
            ah.getNode().distanceModel = 'exponential';
        }
    };
    Q.member3353 = O;
    const M = function (ag) {
        if (!v) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.member3291(AudioNodeType.member3240);
        if (ah !== null && ah !== undefined) {
            ah.getNode().distanceModel = 'linear';
        }
    };
    Q.member3312 = M;
    const K = function (ag) {
        if (!v) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.member3291(AudioNodeType.member3240);
        if (ah !== undefined && ah !== undefined) {
            ah.getNode().distanceModel = 'inverse';
        }
    };
    Q.member3354 = K;
    const I = function (ag, ak, ai, ah) {
        if (!v) {
            return;
        }
        if (ag === undefined || ak === undefined || ai === undefined) {
            return;
        }
        const aj = ag.member3291(AudioNodeType.member3240);
        if (aj !== undefined) {
            aj.getNode().refDistance = ak;
            aj.getNode().maxDistance = ai;
            aj.getNode().rolloffFactor = ah;
        }
    };
    Q.member3313 = I;
    const G = function (ah, am, ai, al) {
        if (!v) {
            return;
        }
        if (ah === undefined || am === undefined) {
            return;
        }
        const aj = ah.member3344(AudioNodeType.member3249);
        if (aj.length > 0) {
            for (let ag = 0; ag < am.length; ag++) {
                const ak = aj[ag].member3342();
                if (ak !== am[ag]) {
                    if (al !== undefined && al > 0) {
                        aj[ag].getNode().gain.linearRampToValueAtTime(am[ag], u() + al);
                    } else {
                        aj[ag].getNode().gain.setValueAtTime(am[ag], u());
                    }
                    aj[ag].member3343(am[ag]);
                }
            }
        }
    };
    Q.member3315 = G;
    Q.member3308 = function (ai) {
        const ah = ai.member3344(AudioNodeType.member3241);
        const al = ai.member3344(AudioNodeType.member3249);
        let aj = 1;
        if (ah !== undefined) {
            for (var ag = 0; ag < ah.length; ag++) {
                aj *= ah[ag].getNode().gain.value;
            }
        }
        if (al !== undefined) {
            let ak = 0;
            for (var ag = 0; ag < al.length; ag++) {
                ak += al[ag].getNode().gain.value;
            }
            ak /= al.length;
            aj *= ak;
        }
        return aj;
    };
    const g = function () {
        if (!v) {
            return;
        }
        if (j != undefined) {
            j.updateData();
        }
        for (var ak = 0; ak < c.length; ak++) {
            if (c[ak].length > 0) {
                let ap = false;
                for (var aj = 0; aj < c[ak].length; aj++) {
                    c[ak][aj].updateData();
                    ap = c[ak][aj].member3306() || ap;
                }
                if (ap) {
                    c[ak].sort(B);
                }
                const an = 3;
                let ag = false;
                var aj = c[ak].length - 1;
                while (ag == false) {
                    var am = c[ak][aj].getPriority();
                    var ah = c[ak][aj].member3332();
                    if (am < 0) {
                        if (ah === VoiceState.member3281) {
                            c[ak][aj].member3299();
                            c[ak][aj].destruct();
                        }
                    } else {
                        ag = true;
                    }
                    --aj;
                    if (aj < 0) {
                        ag = true;
                    }
                }
                if (aj >= c[ak].length - an) {
                    while (aj >= c[ak].length - an) {
                        var am = c[ak][aj].getPriority();
                        var ah = c[ak][aj].member3332();
                        if (ah === VoiceState.member3281) {
                            c[ak][aj].member3299();
                            c[ak][aj].destruct();
                        }
                        aj--;
                    }
                }
            }
        }
        // Decode concurrently across voices, in order within each stream. All
        // packets play on the same clock, so no extra audio contexts are needed.
        for (let index = 0; index < pending.length && active.size < decodeLimit; index++) {
            const request = pending[index];
            const voice = request.member3337();
            if (active.has(voice)) continue;
            pending.splice(index--, 1);
            active.set(voice, request);
            void r
                .decodeAudioData(request.member3339())
                .then(
                    (buffer: AudioBuffer) => {
                        if (v) request.member3340()(buffer);
                    },
                    (error: unknown) => {
                        if (v) request.member3341()(error);
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    Q.member3355 = g;
    const k = function (ai, al, ag, ah, ak) {
        const aj = AudioDecodeRequest();
        aj.init(ai, al, ag, ah, ak);
        pending.push(aj);
    };
    Q.decodeAudioData = k;
    const D = function (ai) {
        for (let index = pending.length - 1; index >= 0; index--) {
            if (pending[index].member3337() === ai) pending.splice(index, 1);
        }
        return !active.has(ai);
    };
    Q.member3309 = D;
    const C = function () {
        return active.size;
    };
    Q.member3356 = C;
    var u = function () {
        return r.currentTime;
    };
    Q.member3254 = u;
    const t = function (aj) {
        return active.get(aj)?.member3338();
    };
    Q.member3329 = t;
    const e = function (ah, ag) {
        r.listener.setPosition(ah[0], ah[1], ah[2]);
        r.listener.setOrientation(ag[0], ag[1], ag[2], 0, -1, 0);
    };
    Q.member3357 = e;
    var B = function (ai, ah) {
        const priority = ai.getPriority();
        const aj = ah.getPriority();
        return aj - priority;
    };
    const m = function (ao) {
        if (v === true) {
            return;
        }
        j = AudioMixer();
        if (j.init(Q) === false) {
            return;
        }
        try {
            r = new (window.AudioContext ?? window.webkitAudioContext)();
            if (r.sampleRate <= 0) {
                r = undefined;
            }
        } catch (an) {}
        if (!r) return;
        decodeLimit = Math.max(1, ao.member3017 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'focus', 'pageshow']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        Q.member3358 = r;
        const am = ao.member3014[AudioChannelConstants.member3009];
        const aq = ao.member3014[AudioChannelConstants.member3010];
        const ah = ao.member3014[AudioChannelConstants.member3011];
        const ag = AudioChannelConstants.member3012 + ao.member3015;
        c = new Array(ag);
        c[AudioChannelConstants.member3009] = new Array(am);
        c[AudioChannelConstants.member3010] = new Array(aq);
        c[AudioChannelConstants.member3011] = new Array(ah);
        for (var ak = 0; ak < ao.member3015; ak++) {
            c[AudioChannelConstants.member3012 + ak] = new Array(ao.member3016[ak]);
        }
        for (var ak = 0; ak < ag; ak++) {
            const ai = c[ak];
            for (let aj = 0; aj < ai.length; aj++) {
                let ap = ak;
                if (ap >= AudioChannelConstants.member3012) {
                    ap = AudioChannelConstants.member3013;
                }
                ai[aj] = VoiceInstance();
                ai[aj].init(3, ap, Q, false);
            }
        }
        v = true;
    };
    if (h.member3359 !== undefined) {
        m(h.member3359);
    }
    return Q;
}
