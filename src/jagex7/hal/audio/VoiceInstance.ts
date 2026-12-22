// 858 bootstrap.dr (module 266)
import { AudioChannelConstants } from './AudioChannelConstants';
import { VoiceState } from './VoiceState';
import { Packet } from '../../bytepacking/Packet';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';
export function VoiceInstance() {
    const bb = {} as {
        init: typeof aH;
        member497: typeof aY;
        member3287: typeof ad;
        member3288: typeof aG;
        member3289: typeof aP;
        start: typeof x;
        member3290: typeof aD;
        member3294: typeof aC;
        member3296: typeof az;
        member3299: typeof ao;
        member3303: typeof ar;
        destruct: typeof R;
        member1999: typeof ay;
        member3304: typeof ax;
        member3305: typeof aw;
        getPriority: typeof aL;
        member3306: typeof av;
        member3307: (bl?: any, bo?: any, bm?: any, bq?: any) => void;
        updateData: typeof aV;
        member3322: typeof aN;
        hasResourceAllocator: any;
        member3332: typeof V;
        member3333: typeof U;
        setPosition: typeof a9;
        setVelocity: typeof m;
        member3334: typeof aB;
    };
    const s = true;
    var a0: any = false;
    let am = AudioChannelConstants.member3008;
    let aq = VoiceState.member3276;
    let ai = undefined;
    let aX;
    let T;
    let ag;
    let h;
    let aZ;
    let an;
    let N;
    let aj;
    let r;
    let g;
    let y;
    let aO;
    let a8;
    let aR;
    let Y;
    let au;
    let a1;
    let bh;
    let F;
    let S;
    let D;
    let j;
    let a6;
    let aM;
    let aF;
    let pos;
    let X;
    let u;
    let t;
    let aQ;
    let i;
    let ap;
    let numPacketsDecoded;
    let aI;
    let numPacketsDecodedOptimal;
    let aK;
    let a7;
    let M;
    let aE;
    let al;
    let e;
    let aJ;
    let at;
    let I;
    let a2;
    let aa;
    let P;
    let H;
    let a3;
    let be;
    let aT;
    let b;
    let aA;
    let K;
    let bj;
    let A;
    let aS;
    let aU = 0;
    const pausedPackets: (() => void)[] = [];
    let o;
    let n;
    let G;
    let ah = false;
    let af = 3000;
    let ae = 0;
    let ab = 1;
    const aH = function (bq, bl, bo, bm) {
        L();
        aM = bm;
        am = bl;
        aq = VoiceState.member3277;
        ai = bo;
        aK = bq;
        a0 = true;
        return true;
    };
    bb.init = aH;
    const aY = function () {
        aX = undefined;
        am = AudioChannelConstants.member3008;
        aq = VoiceState.member3276;
    };
    bb.member497 = aY;
    const ad = function () {
        for (let bl = 0; bl < aF.length; bl++) {
            const bm = aF[bl];
            if (ai.member3286(bm)) {
                return true;
            }
        }
        return g > 0.01 && aF.length > 0;
    };
    bb.member3287 = ad;
    const aG = function (br, bq, bv, bm, bo, bt, bl, bx) {
        aX = br;
        if (aX !== null && aX !== undefined && bq !== null && bq !== undefined) {
        }
        if ((aX === null || aX === undefined) && (bq === null || bq === undefined)) {
            return false;
        }
        if (aX === undefined) {
            T = bq;
        }
        Y = bv;
        g = bm;
        au = bo;
        bj = bt;
        A = bl;
        a6 = bx;
        at = true;
        return O();
    };
    bb.member3288 = aG;
    var O = function () {
        let br;
        if (aX !== undefined) {
            br = aX;
        } else if (T !== undefined) {
            ag = 0;
            br = T(ag);
        }
        if (br !== undefined && br !== null) {
            const packet = new Packet(undefined, br);
            if (packet.g1() !== 74 || packet.g1() != 65 || packet.g1() !== 71 || packet.g1() !== 65) {
                throw new Error('1682 ');
            }
            N = packet.g4();
            aj = packet.g4();
            if (aj < 0) {
                aj = ~aj;
                r = true;
            }
            const bm = packet.g4();
            h = packet.g4();
            X = packet.g4();
            numPacketsDecodedOptimal = aK > X ? X : aK;
            for (var bl = 0; bl < X; bl++) {
                u[bl] = packet.g4();
                aQ[bl] = packet.g4();
            }
            pos = packet.getPos();
            for (var bl = 0; bl < (T === undefined ? X : 1); bl++) {
                const bq = packet.getPos();
                const bo = bq + u[bl];
                t[bl] = bq;
                packet.setPos(bo);
            }
            a7 = at ? new Array(numPacketsDecodedOptimal) : new Array(X);
            M = new Array(a7.length);
            aE = new Array(a7.length);
            return true;
        }
        return br === undefined ? undefined : false;
    };
    const aP = function (bl, bm) {
        if (bm !== undefined && bm > 0) {
            y = g;
            aO = bl;
            a8 = ai.member3254() + bm;
            aR = ai.member3254();
        } else {
            y = -1;
            aO = -1;
            a8 = -1;
            aR = -1;
            g = bl;
        }
    };
    bb.member3289 = aP;
    const x = function () {
        if (aq === VoiceState.member3282) {
            if (aF.length > 0) {
                aq = VoiceState.member3281;
            } else {
                aq = VoiceState.member3279;
            }
            return;
        }
        if (aq >= VoiceState.member3279) {
            return;
        }
        aq = VoiceState.member3279;
        J();
        if (numPacketsDecoded >= numPacketsDecodedOptimal) {
            v();
        }
    };
    bb.start = x;
    const aD = function () {
        if (aq >= VoiceState.member3279) {
            return;
        }
        aq = VoiceState.member3279;
        for (let bl = numPacketsDecoded; bl < numPacketsDecodedOptimal; bl++) {
            J();
        }
    };
    bb.member3290 = aD;
    const aC = function () {
        if (aS) return;
        aS = true;
        aU = ai.member3254();
        for (let bl = 0; bl < aF.length; bl++) {
            ai.member3293(aF[bl], 0);
        }
    };
    bb.member3294 = aC;
    const az = function () {
        if (!aS) return;
        aS = false;
        const br = ai.member3254() - aU;
        a3 += br;
        for (let index = 0; index < aE.length; index++) {
            if (aE[index] !== undefined) aE[index] += br;
        }
        for (let bl = 0; bl < aF.length; bl++) {
            const node = aF[bl].member3291(AudioNodeType.member3239).getNode();
            if (node.endTime >= 0 && node.endTime <= aU) {
                aF.splice(bl--, 1);
                continue;
            }
            const offset = Math.max(0, aU - node.member3295);
            const endTime = node.endTime < 0 ? -1 : node.endTime + br;
            aF[bl] = d(node.buffer, node.member3295 + br, endTime, 0, 0, offset, Y, g, a6);
        }
        for (const decode of pausedPackets.splice(0)) decode();
    };
    bb.member3296 = az;
    const ao = function () {
        if (aq >= VoiceState.member3282 || aq < VoiceState.member3278) {
            return;
        }
        aq = VoiceState.member3282;
        for (var bm = 0; bm < aF.length; bm++) {
            var bq = aF[bm];
            var bo = ai.member3297(bq);
            const bl = ai.member3298(bq);
            if (bo === true) {
                continue;
            }
            if (bl === true) {
                ai.member3293(bq, 0);
            } else {
                ai.member3293(bq, 0);
            }
        }
        for (var bm = 0; bm < aF.length; bm++) {
            var bq = aF[bm];
            var bo = ai.member3297(bq);
            if (bo === true) {
                aF.splice(bm, 1);
                --bm;
                continue;
            }
        }
    };
    bb.member3299 = ao;
    var v = function () {
        if (ac() === false) {
            return;
        }
        if (at == true) {
            aq = VoiceState.member3281;
            var bC = h;
            if (I === true) {
                for (var bA = 0; bA < bC; bA++) {
                    P[bA] = 0;
                }
                k(1, bC, aW, Y, g);
            } else {
                var bm = 0;
                var bB = ai.member3254();
                var bx = X <= 1 && bj === true;
                for (var bA = 0; bA < a7.length; bA++) {
                    var bt = a7[bA];
                    bm += bt.length;
                    var bv = c(N, aZ, bt.sampleRate);
                    var bq = c(aj, aZ, bt.sampleRate);
                    var bl = bv / bt.sampleRate;
                    var bo = bq / bt.sampleRate;
                    var br = 0;
                    if (A >= 0) {
                        br = bx ? bB + bt.duration * A : bB + bt.duration;
                    } else {
                        br = -1;
                    }
                    aF.push(d(bt, bB, br, bl, bo, 0, Y, g, a6));
                    aE[bA] = bB;
                    M[bA] = bt.duration;
                    bB += bt.duration;
                }
                a3 = bB;
            }
        } else {
            aq = VoiceState.member3281;
            for (var bA = 0; bA < bC; bA++) {
                P[bA] = 0;
            }
            var bC = h;
            var bm = 0;
            var bB = ai.member3254();
            var bx = X <= 1 && bj === true;
            for (var bA = 0; bA < a7.length; bA++) {
                var bt = a7[bA];
                bm += bt.length;
                var bv = c(N, aZ, bt.sampleRate);
                var bq = c(aj, aZ, bt.sampleRate);
                var bl = bv / bt.sampleRate;
                var bo = bq / bt.sampleRate;
                if (A >= 0) {
                    br = bx ? bB + bt.duration * A : bB + bt.duration;
                } else {
                    br = -1;
                }
                aF.push(d(bt, bB, br, bl, bo, 0, Y, g, a6));
                bB += bt.duration;
            }
        }
    };
    var aW = function (bv) {
        if (aJ < t.length) {
            let bq = a7[a2];
            var br: any = new Array(bv.outputBuffer.numberOfChannels);
            const bm = new Array();
            let bo = false;
            for (var bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                aa[bt] = 0;
                br[bt] = bv.outputBuffer.getChannelData(bt);
                if (bq.numberOfChannels > bt) {
                    bm[bt] = bq.getChannelData(bt);
                } else {
                    bm[bt] = undefined;
                }
            }
            while (bo == false) {
                for (var bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                    for (var bl: any = aa[bt]; bl < br[bt].length; bl++) {
                        if (bm[bt] != undefined) {
                            br[bt][bl] = bm[bt][P[bt]];
                            P[bt]++;
                            aa[bt]++;
                        } else {
                            br[bt][bl] = 0;
                            aa[bt]++;
                        }
                        if (bm[bt] != undefined && P[bt] >= bm[bt].length) {
                            break;
                        }
                    }
                }
                if (bm[0] != undefined && P[0] >= bm[0].length) {
                    ++aJ;
                    if (aJ >= aI) {
                        for (var bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                            bm[bt] = undefined;
                        }
                        if (numPacketsDecoded > 0) {
                            numPacketsDecoded--;
                        }
                        if (i > 0) {
                            --i;
                        }
                    } else {
                        a2++;
                        if (aJ == aI) {
                            console.log('===AUDIO BUFFERING STARVING!===');
                        }
                        if (numPacketsDecoded > 0) {
                            numPacketsDecoded--;
                        }
                        if (i > 0) {
                            --i;
                        }
                        if (a2 >= a7.length) {
                            a2 = 0;
                        }
                        bq = a7[a2];
                        for (var bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                            if (bq.numberOfChannels > bt) {
                                bm[bt] = bq.getChannelData(bt);
                            } else {
                                bm[bt] = undefined;
                            }
                            P[bt] = 0;
                        }
                    }
                }
                if (aa[0] >= br[0].length) {
                    bo = true;
                }
            }
        } else {
            for (var bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                var br: any = bv.outputBuffer.getChannelData(bt);
                for (var bl: any = 0; bl < br.length; bl++) {
                    br[bl] = 0;
                }
            }
        }
    };
    var J = function () {
        if (ac() === false) {
            return;
        }
        if (at == true) {
            if (numPacketsDecoded < numPacketsDecodedOptimal && i < numPacketsDecodedOptimal) {
                let br = bj === false || (bj === true && (K < A || A < 0));
                if ((br && ap < X) || (X > 1 && bj === true && aT >= 0)) {
                    var bm;
                    if (T !== undefined) {
                        bm = T(aQ[ag]);
                        if (bm === null || bm === undefined) {
                            return;
                        }
                    }
                    if (e >= t.length) {
                        e = aT;
                        aT = -1;
                        ++K;
                        if (K < A && A >= 0) {
                            aI = 0;
                            ap = 0;
                        }
                    }
                    br = bj === false || (bj === true && (K < A || A < 0));
                    if (br) {
                        const bt = aT < 0;
                        if (bm === undefined) {
                            bm = aX.slice(t[e], t[e] + u[e]);
                        } else if (ag === 0) {
                            bm = bm.slice(t[0], t[0] + u[0]);
                        }
                        if (bm === null || bm === undefined) {
                            return;
                        }
                        ag++;
                        if (ag >= X) {
                            ag = 0;
                        }
                        var bl = al;
                        const bv = bt;
                        const bq = G.member3300();
                        if (bq.member3301 === undefined || bq.member3301(e) === undefined) {
                            ai.decodeAudioData(
                                bb,
                                bv,
                                bm,
                                function (bx) {
                                    E(bx, bl, true);
                                },
                                W
                            );
                        } else {
                            E(G.member3300().member3301(e), bl, false, bv);
                        }
                        ++e;
                        ++i;
                        ++ap;
                        ++al;
                        var bo = at ? numPacketsDecodedOptimal : X;
                        if (al >= bo) {
                            al = 0;
                        }
                    }
                }
            }
        } else if (numPacketsDecoded < X && i < X && ap < X) {
            if (e < t.length) {
                var bm = aX.slice(t[e], t[e] + u[e]);
                e++;
                ++i;
                ++ap;
                var bl = al;
                ai.decodeAudioData(
                    bb,
                    bm,
                    function (bx) {
                        E(bx, bl);
                    },
                    W
                );
                ++al;
                var bo = at ? numPacketsDecodedOptimal : X;
                if (al >= bo) {
                    al = 0;
                }
            }
        }
    };
    const B = function () {
        if (aS) {
            return;
        }
        const bo = ai.member3254();
        if (aO >= 0) {
            if (bo >= a8) {
                g = aO;
                y = -1;
                aO = -1;
                a8 = -1;
                aR = -1;
            } else {
                const br = aO - y;
                const bE = a8 - aR;
                const bx = br / bE;
                g = y + bx * (bo - aR);
                g = Math.max(0, Math.min(1, g));
            }
        }
        if (aq >= VoiceState.member3281 && at === true && I === false) {
            let bA = Number.MAX_VALUE;
            let bD = 0;
            for (var bC = 0; bC < M.length; bC++) {
                const bv = aE[bC];
                const bF = M[bC];
                bD += bF;
                if (bv < bA) {
                    bA = bv;
                }
                // An expired slot stays empty until its replacement has actually decoded.
                if (bv !== undefined && bv + bF <= bo && !(bj && X === 1)) {
                    aE[bC] = undefined;
                    if (numPacketsDecoded > 0) {
                        numPacketsDecoded--;
                    }
                    if (i > 0) {
                        --i;
                    }
                }
            }
            for (var bC = 0; bC < aF.length; bC++) {
                const bl = aF[bC];
                const bt = ai.member3297(bl);
                if (bt === true) {
                    aF.splice(bC, 1);
                    --bC;
                    continue;
                }
                ai.member3302(bl, g);
                if (au === true) {
                    Q(bl);
                }
            }
            if (aq == VoiceState.member3281) {
                const bB = X <= 1 && bj === true;
                if (bB) {
                    if (A > 0 && bA + bD * A < bo) {
                        aq = VoiceState.member3283;
                    }
                } else if ((bj === false || (aA >= A && A >= 0)) && aI >= X && a3 <= bo) {
                    aq = VoiceState.member3283;
                }
            }
        }
    };
    const a5 = function () {
        L();
        aq = VoiceState.member3277;
    };
    const ar = function (bl) {
        if (aq >= VoiceState.member3278) {
        }
        L();
        G = bl;
        aq = VoiceState.member3278;
        return;
    };
    bb.member3303 = ar;
    const R = function () {
        if (aq < VoiceState.member3278) {
        }
        aq = VoiceState.member3284;
        return;
    };
    bb.destruct = R;
    const ay = function () {
        return aq === VoiceState.member3283;
    };
    bb.member1999 = ay;
    const ax = function () {
        return aq === VoiceState.member3282;
    };
    bb.member3304 = ax;
    var L = function () {
        aX = undefined;
        T = undefined;
        ag = 0;
        a7 = undefined;
        h = 1;
        aZ = 22050;
        an = 0;
        g = 1;
        y = -1;
        aO = -1;
        a8 = -1;
        aR = -1;
        Y = undefined;
        au = false;
        a1 = undefined;
        bh = {};
        F = undefined;
        S = undefined;
        D = 0;
        j = 0;
        a6 = 1;
        aF = [];
        aM = false;
        pos = 0;
        X = 0;
        u = new Array();
        t = new Array();
        aQ = new Array();
        i = 0;
        ap = 0;
        numPacketsDecoded = 0;
        aI = 0;
        a7;
        M;
        aE;
        al = 0;
        e = 0;
        aJ = 0;
        at = true;
        I = false;
        a2 = 0;
        aa = new Array();
        P = new Array();
        H = 0;
        a3 = 0;
        aS = false;
        aU = 0;
        pausedPackets.length = 0;
        be = 0;
        aT = -1;
        b = -1;
        numPacketsDecodedOptimal = 3;
        aA = 0;
        K = 0;
        bj = false;
        A = -1;
        o = -1;
        n = true;
        G = undefined;
        ah = false;
        af = 3000;
        ae = 0;
        ab = 1;
    };
    const aw = function () {
        return G;
    };
    bb.member3305 = aw;
    const aL = function () {
        return o;
    };
    bb.getPriority = aL;
    const av = function () {
        const bl = n;
        n = false;
        return bl;
    };
    bb.member3306 = av;
    bb.member3307 = function (bl, bo, bm, bq) {
        ah = bl;
        af = bo;
        ae = bm;
        ab = bq;
    };
    const z = function () {
        if (aq >= VoiceState.member3277 && Y != undefined) {
            const bq = Y.member3265();
            let bo = bq;
            let br = g;
            for (let bm = 0; bm < aF.length; bm++) {
                const bl = ai.member3308(aF[bm]);
                if (bl > br) {
                    br = bl;
                }
            }
            bo *= br;
            if (!ad() && aq == VoiceState.member3281 && !(at && aI < X)) {
                bo = -1;
            }
            if (o != bo) {
                o = bo;
                n = true;
            }
        }
    };
    const aV = function () {
        if (aS && aq < VoiceState.member3282) return;
        z();
        if (aq >= VoiceState.member3279) {
            if (aq == VoiceState.member3284) {
                if (ai.member3309(bb) === true) {
                    a5();
                }
            } else if (at === true) {
                if (aq != VoiceState.member3283 && numPacketsDecoded < numPacketsDecodedOptimal) {
                    J();
                } else if (aq < VoiceState.member3281) {
                    v();
                }
            } else if (aq != VoiceState.member3283 && numPacketsDecoded < X) {
                J();
            } else if (aq < VoiceState.member3281) {
                v();
            }
        }
        B();
    };
    bb.updateData = aV;
    var Q = function (bl) {
        if (au === false) {
            return;
        }
        if (a1 === undefined) {
            ai.member3310(bl, F);
            ai.member3311(bl, S);
            ai.member3312(bl);
            ai.member3313(bl, D, j, 0.9);
        } else {
            bh.member3314 = bl;
            bh.setPosition = ai.member3310;
            bh.setVelocity = ai.member3311;
            bh.member3315 = ai.member3315;
            bh.member3316 = ah;
            bh.member3317 = af;
            bh.member3318 = ae;
            bh.member3319 = ab;
            bh.member3320 = ai.member3320;
            bh.member3321 = ai.member3321;
            a1(F, S, bh);
            ai.member3312(bl);
            ai.member3313(bl, 10000, 1, 1);
        }
    };
    const aN = function (bm, bl) {
        a1 = bm;
        bh = bl;
    };
    bb.member3322 = aN;
    const a4 = function (bl) {
        bl.target.member3323 = PlaybackState.FINISHED_STATE;
    };
    var d = function (bq, bm, bt, bA, bv, bx, bB, bC, br) {
        let bl = undefined;
        const bo = bj === true && X <= 1;
        if (a1 !== undefined && bh !== undefined && bh.member3324 !== undefined) {
            bl = ai.member3325(bq, bm, bt, bx, bo, bo ? bA : -1, bo ? bv : -1, bB, bC, bh, br, ah, af, ae, ab);
        } else {
            bl = ai.member3326(bq, bm, bt, bx, bo, bo ? bA : -1, bo ? bv : -1, bB, bC, au, br);
        }
        if (bl !== undefined) {
            bl.member3291(AudioNodeType.member3239).getNode().onended = a4;
            bl.member3291(AudioNodeType.member3239).getNode().member3323 = PlaybackState.member3285;
            return bl;
        }
    };
    var k = function (bm, bt, bq, bo, bl) {
        const br = ai.member3328(bm, bt, bq, bo, bl, au);
        br.member3291(AudioNodeType.member3239).getNode().member3323 = PlaybackState.member3285;
        aF.push(br);
    };
    var c = function (bm, bo, bl) {
        return Math.max(Math.floor((bl / bo) * bm), 0);
    };
    var E = function (bJ, bH, bv?: any, bm?: any) {
        if (aq >= VoiceState.member3282) return;
        const bq = bv ? ai.member3329(bb) : bm;
        if (aS) {
            // A jingle can pause the voice while the browser is decoding a packet.
            pausedPackets.push(() => E(bJ, bH, false, bq));
            return;
        }
        const bF = be;
        let br = false;
        let bI = false;
        let bG = 0;
        let bL = 0;
        let bx = 0;
        const bM = bj === true && X === 1;
        let bK = 0;
        be += bJ.length;
        const bD = c(N, aZ, bJ.sampleRate);
        let bE = c(aj, aZ, bJ.sampleRate);
        if (aI % X >= X - 1) {
            if (bE > be) {
                bE = be;
            }
        }
        if (bq === true && bj === true && aT < 0 && be >= bD) {
            aT = aI % X;
            br = true;
            bx = aA > 0 ? bD - bF : 0;
            bK = bx / bJ.sampleRate;
            b = -1;
        }
        if (bj === true && b < 0 && be >= bE) {
            b = aI % X;
            bI = true;
            const bC = be - bF;
            bL = (bE - bF) / bJ.sampleRate;
            be = 0;
        }
        a7[bH] = bJ;
        const bB = G.member3300();
        if (bB.member3331 !== undefined) {
            bB.member3331(aI, bJ);
        }
        if (at === true && aq == VoiceState.member3281 && I === false) {
            // Network stalls and background tabs can leave the old deadline in the past.
            a3 = Math.max(a3, ai.member3254());
            M[bH] = bJ.duration;
            aE[bH] = a3;
            bG = bI ? a3 + bL : a3 + bJ.duration;
            aF.push(d(a7[bH], a3, bG, bK, bL, bx, Y, g, a6));
            a3 += bJ.duration;
        }
        if (bI === true) {
            ++aA;
        }
        ++numPacketsDecoded;
        ++aI;
    };
    var W = function () {
        // Never leave a voice waiting forever for a packet that failed to decode.
        ao();
    };
    var a0: any = function () {
        return a0;
    };
    bb.hasResourceAllocator = a0;
    const V = function () {
        return aq;
    };
    bb.member3332 = V;
    const U = function () {
        return am;
    };
    bb.member3333 = U;
    var ac = function () {
        if (aq === VoiceState.member3276 || aq === VoiceState.member3277) {
            return false;
        }
        if (aX === undefined && T === undefined) {
            return false;
        }
        if (ai === undefined) {
            return false;
        }
        return true;
    };
    const a9 = function (bl) {
        F = bl;
    };
    bb.setPosition = a9;
    const m = function (bl) {
        S = bl;
    };
    bb.setVelocity = m;
    const aB = function (bm, bl) {
        D = bm;
        j = bl;
    };
    bb.member3334 = aB;
    return bb;
}
