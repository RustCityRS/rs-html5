// 858 bootstrap.xt (module 356)
import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import type { SoundInstance } from '../../../audio/SoundInstance';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { vec3 } from '../../../glMatrix/vec3';
import { mat4 } from '../../../glMatrix/mat4';
import { AudioChannelSettings } from '../../../hal/audio/AudioChannelSettings';
import { SoundManager } from '../../../audio/SoundManager';
import { LRUCache } from '../../../datastructure/LRUCache';
import { BussType } from './BussType';
import { SubBussType } from './SubBussType';
import { SoundType } from './SoundType';
import { Js5Archive } from '../config/Js5Archive';
import { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { SoundShape } from './SoundShape';
export class SoundSystem {
    declare static member4018: typeof u;
    declare static member4019: typeof t;
    declare static member4037: typeof U;
    static member3993(am, aj, an, ak, al) {
        Y = am;
        E = aj;
        c = an;
        A = ak;
        ag = al;
    }
    static member3994(ak, aj, al) {
        if (!S) {
            return;
        }
        if (aj !== undefined && aj !== null) {
            aj.member3995 = ak;
            if (al !== 0) {
                aj.member3652(al, true);
            }
            U(aj);
        }
    }
    static startGroup(al) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (ak.member3995 !== undefined && ak.member3995 == al) {
                if (!ak.member3653()) {
                    ak.start();
                }
            }
        }
    }
    static stopGroup(al) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (
                ak.member3995 !== undefined &&
                ak.member3995 == al &&
                ak.member3636() !== SoundInstanceState.member3283 &&
                ak.member3636() !== SoundInstanceState.member3282
            ) {
                ak.member3299();
            }
        }
    }
    static member3998(al) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (ak.member3995 !== undefined && ak.member3995 == al) {
                ak.member3649();
            }
        }
    }
    static member3999() {
        N = !N;
        DebugMonitor.document.getElementById('tab_audio_debug_status').textContent = N ? 'ENABLED' : 'DISABLED';
        DebugMonitor.document.getElementById('tab_audio_debug_status').style.color = N ? 'green' : 'red';
    }
    static member4000(aj) {
        Q = aj;
    }
    static member4001() {
        I = !I;
        F = !F;
        j = !j;
    }
    static member4002() {
        C = !C;
        DebugMonitor.document.getElementById('tab_audio_debug_locations_button').textContent = C
            ? 'Hide Audio Locations'
            : 'Show Audio Locations';
    }
    static member4003() {
        r = !r;
    }
    static member4004() {
        q = !q;
    }
    static member4005() {
        j = !j;
    }
    static member4006() {
        ad = !ad;
    }
    static member4007() {
        ai = !ai;
        DebugMonitor.document.getElementById('tab_audio_debug_instances_freeze').textContent = ai
            ? 'Unfreeze Instances View'
            : 'Freeze Instances View';
    }
    static init(am, al, _options, _onSongPreloaded, _onSongEnd) {
        const ak = BrowserRuntime.getPrefixedProperty(document, 'audioContext');
        af = am;
        options = _options;
        L = af;
        b = vec3.create();
        z = vec3.create();
        viewMatrix = mat4.create();
        const aj = AudioChannelSettings();
        aj.member3018();
        S = SoundManager.member3987(aj);
        if (S) {
            v();
            lruCache = new LRUCache({
                cacheSize: al
            });
        }
        onSongPreloaded = _onSongPreloaded;
        onSongEnd = _onSongEnd;
    }
    static addBuss(aj, al, am) {
        if (SoundManager.member3275(aj) !== undefined) {
            return;
        }
        const ak = (1 / 65535) * am;
        SoundManager.addBuss(aj, al == 255 ? -1 : al, ak);
    }
    static setMixBussLevel(aj, am) {
        const al = SoundManager.member3275(aj);
        if (al !== undefined) {
            const ak = (1 / 65535) * am;
            al.member3252(ak);
        }
    }
    static member4009(al, am, aj, ak, filterGain = 1) {
        const an = SoundManager.member3275(al);
        if (an !== undefined) {
            an.member3260(am, aj, ak, filterGain);
        }
    }
    static member3274(aj) {}
    static service(aj, aq) {
        if (!S) {
            return;
        }
        aa = aq;
        SoundManager.member3355();
        if (aj.ready()) {
            aj.member3621(b);
            aj.member3620(z);
            aj.getViewMatrix(viewMatrix);
            P = b;
            SoundManager.member3357(b, z);
        }
        for (var ao = 0; ao < h.length; ao++) {
            h[ao].member4010.updateData();
        }
        if (O !== null && G === false) {
            if (O.member3636() === SoundInstanceState.member3280) {
                if (onSongPreloaded !== undefined) {
                    onSongPreloaded(O.member3300().member3658());
                }
                G = true;
            }
        }
        for (var ao = 0; ao < k.length; ao++) {
            const al = k[ao];
            al.member3654();
            al.member3655();
            al.updateData();
            if (al.member3636() === SoundInstanceState.member3283 || al.member3636() === SoundInstanceState.member3282) {
                if (al === s) {
                    s = undefined;
                    o = false;
                    al.member3650();
                    k.splice(ao, 1);
                    --ao;
                    if (ae >= 0) {
                        SoundSystem.playSong(ae);
                        ae = -1;
                    }
                } else {
                    // Muting changes mixer gain. Only a finished or stopped voice ends a song.
                    if (al === currentSong) {
                        currentSong = undefined;
                        if (al.member3647() === SubBussType.MUSIC_SUB) onSongEnd?.(al.member3300().member3658());
                    }
                    al.member3650();
                    k.splice(ao, 1);
                    --ao;
                }
            }
        }
        let an = af;
        for (var ao = 0; ao < D.length; ao++) {
            const am = D[ao].member3636();
            if (am !== SoundInstanceState.member3635) {
                --an;
            }
        }
    }
    static member4012(aj) {
        if (aj === undefined) {
            return;
        }
        const ak = aj.member3642();
        if (ak.type === SoundType.member3753) {
            aj.member3299();
        } else {
            aj.member3299();
        }
    }
    static member4013(aj) {
        if (aj === undefined) {
            return;
        }
        const ak = aj.member3642();
        if (ak.is3D) {
            if (y(aa, aj.getPosition(), ak.maxDistance)) {
                if (aj.member3995 == undefined) {
                    aj.start();
                }
            }
        }
    }
    static member4014(aj) {
        x = aj;
    }
    static member4016(aj) {
        J = aj;
        if (!J) {
            SoundSystem.stopSong(true);
        }
    }
    static playSong(ak, aj?: any) {
        SoundSystem.member4020(ak, aj, 255, false, 0, 0, 0, 0, 0);
    }
    static member4020(ak, az, au, ap, ar, ax, aw, ao, at, soundShapeParameters?) {
        if (!S) {
            return;
        }
        if (!Q) {
            return;
        }
        if (o) {
            ae = ak;
            return;
        }
        if (ak === -1) {
            SoundSystem.stopSong(false);
            return;
        }
        const buss = az === undefined || az === false ? SubBussType.MUSIC_SUB : BussType.MUSIC_LOGIN;
        // A track fading out after a region change cannot satisfy a new request for the same ID.
        if (
            currentSong?.member3300().member3658() === ak &&
            currentSong.member3647() === buss &&
            currentSong.member3636() < SoundInstanceState.member3634
        ) {
            return;
        }
        const aj = W(SoundType.member3761);
        for (let aC = 0; aC < aj.length; aC++) {
            if (aj[aC] !== O) {
                aj[aC].member3299(2);
            }
        }
        if (O != null && O.member3300().member3658() === ak) {
            O.member3646(buss);
            O.start();
            currentSong = O;
            O = null;
            return;
        }
        const aA = e(ak, true);
        if (aA === undefined) {
            return;
        }
        const av = aA.member4010;
        const aB = B(av);
        if (aB === undefined) {
            return;
        }
        aB.member3646(buss);
        aB.member3289(au / 255);
        aB.member3639(false, 0);
        const am = {
            member4021: aB,
            member4022: SoundSystem,
            type: SoundType.member3761
        };
        aB.member3641(am);
        if (ap) {
            aB.member3637(true);
            const al = vec3.create();
            al[0] = ax;
            al[2] = aw;
            aB.setPosition(al);
            const an = ao * MapConstants.FINE_PER_TILE;
            const aq = at * MapConstants.FINE_PER_TILE;
            aB.member3334(an, aq);
            const ay = new ab(aB, al, ar, soundShapeParameters);
            aB.member3322(a, ay);
        }
        aB.start();
        currentSong = aB;
        U(aB);
        if (onSongPreloaded !== undefined) {
            onSongPreloaded(ak);
        }
    }
    static preloadSong(al, aj) {
        if (!S) {
            return;
        }
        if (!Q) {
            return;
        }
        const ao = e(al, true);
        if (ao === undefined) {
            return;
        }
        const an = ao.member4010;
        const ak = B(an);
        if (ak === undefined) {
            return;
        }
        ak.member3646(SubBussType.MUSIC_SUB);
        ak.member3289(aj / 255);
        ak.member3639(false, 0);
        const am = {
            member4021: ak,
            member4022: SoundSystem,
            type: SoundType.member3761
        };
        ak.member3641(am);
        ak.member3649();
        if (O !== null) {
            O.member3299();
        }
        O = ak;
        G = false;
        U(ak);
    }
    static stopSong(al) {
        if (!S) {
            return;
        }
        if (!Q) {
            return;
        }
        const ak = W(SoundType.member3761);
        for (let aj = 0; aj < ak.length; aj++) {
            const am = ak[aj].member3300().member3658();
            ak[aj].member3299(2);
            if (onSongEnd !== undefined && al) {
                onSongEnd(am);
            }
        }
        currentSong = undefined;
        O = null;
        ae = -1;
    }
    static playJingle(al, aq?: any) {
        if (!S) {
            return;
        }
        if (o) {
            return;
        }
        if (aq === undefined) {
            aq = 255;
        }
        if (aq != 0 && al >= 0) {
            const ap = W(SoundType.member3761);
            if (ap !== undefined && ap.length > 0) {
                for (let aj = 0; aj < ap.length; aj++) {
                    ap[aj].member3648(150);
                }
            }
            ae = currentSong?.member3300().member3658() ?? -1;
            const ao = e(al, true);
            if (ao === undefined) {
                return;
            }
            const an = ao.member4010;
            const ak = B(an);
            if (ak === undefined) {
                return;
            }
            ak.member3646(SubBussType.MUSIC_SUB);
            ak.member3289(1);
            ak.member3639(false, 0);
            const am = {
                member4021: ak,
                member4022: SoundSystem,
                type: SoundType.member3761
            };
            ak.member3641(am);
            ak.start();
            o = true;
            s = ak;
            U(ak);
        }
    }
    static createSound(am, az, au, an, aq, at, al, aw, aA, ap, av?: any, _arg11?: unknown) {
        if (!S) {
            return undefined;
        }
        if (ap < 0) {
            ap = 0;
        }
        an = Math.max(0, Math.min(an, 255));
        av = Math.max(0, av);
        if (al === undefined) {
            al = SoundShape.member3893;
        }
        if (al !== SoundShape.member3893) {
            if (!y(aa, aA, aw !== undefined ? aw.maxDistance : 0)) {
                return undefined;
            }
        }
        if (av === undefined || av <= 0 || isNaN(av)) {
            av = 1;
        }
        if (aq === undefined) {
            aq = SubBussType.SFX_SUB;
        }
        const ao = e(az, false);
        if (ao === undefined) {
            return undefined;
        }
        const ax = ao.member4010;
        const ar = B(ax);
        if (ar === undefined) {
            return undefined;
        }
        ar.member3646(aq);
        ar.member3644(at);
        if (al !== SoundShape.member3893) {
            ar.member3637(true);
            ar.setPosition(aA);
            const ak = aw !== undefined ? aw.member3985 * MapConstants.FINE_PER_TILE : 0;
            const aj = aw !== undefined ? aw.maxDistance * MapConstants.FINE_PER_TILE : 0;
            ar.member3334(ak, aj);
            if (al === SoundShape.member3889) {
                var ay = new ab(ar, aA, ap, aw);
                ar.member3322(a, ay);
            } else if (al === SoundShape.member3890) {
                var ay = new ab(ar, aA, ap, aw);
                ay.member4029 = false;
                ar.member3322(i, ay);
            } else if (al === SoundShape.member3891) {
                var ay = new ab(ar, aA, ap, aw);
                ay.member3324 = false;
                ar.member3322(a, ay);
            } else if (al === SoundShape.member3892) {
                var ay = new ab(ar, aA, ap, aw);
                ay.member4029 = false;
                ay.member3324 = false;
                ar.member3322(i, ay);
            }
        }
        ar.member3289(an / 255);
        ar.member3643(av / 255);
        ar.member3639(au > 1 || au < 0, au > 0 ? au - 1 : au);
        ar.member3641(new d(ar, am, aw));
        return ar;
    }
    static playSound(ak, au, ap, al, an, aj, ar, av, am, aq, at?: any) {
        if (!S) {
            return undefined;
        }
        const ao = SoundSystem.createSound(ak, au, ap, al, an, SoundSystem, aj, ar, av, am, aq);
        if (ao !== null && ao !== undefined) {
            if (at === 0) {
                ao.start();
            } else {
                ao.member3652(at, false);
            }
            U(ao);
        }
    }
    static member4038(ao, aq?: any) {
        if (!S) {
            return;
        }
        let am;
        if (aq === undefined || aq === false) {
            am = k;
        } else {
            am = D;
        }
        for (let aj = 0; aj < am.length; aj++) {
            const ap = am[aj];
            const ak = ap.member3636();
            const an = ap.member3647();
            const al = SoundManager.member3992(an, ao);
            if (al && ak === SoundInstanceState.member3281) {
                ap.member3299(0.15);
            }
        }
    }
    static mainDraw(al, ak, aj) {}
}
var N = false;
var Q = true;
var F = false;
var I = false;
var C = false;
var q = false;
var r = false;
var j = false;
var ad = false;
var ai = false;
var S = false;
var onSongEnd;
var onSongPreloaded;
const V = [];
var o = false;
var s;
let currentSong: ReturnType<typeof SoundInstance> | undefined;
var ae;
let E = 4000;
let c = 2;
let A = 7 * MapConstants.FINE_PER_TILE;
let ag = 15 * MapConstants.FINE_PER_TILE;
let Y = false;
var O = null;
var G = false;
const X = new Float32Array(3);
var af = 32;
let L = 0;
var k = [];
var D = [];
var h = [];
let P = undefined;
let options;
var b;
var aa = undefined;
var z;
var viewMatrix;
let lruCache;
let x = -1;
var J = true;
var v = function () {
    SoundManager.addBuss(BussType.SFX, undefined, 0.5, {
        member3269: options.soundVolume,
        member3268: options.soundVolume.getValue,
        member3270: 255
    });
    SoundManager.addBuss(BussType.MUSIC, undefined, 1, {
        member3269: options.musicVolume,
        member3268: options.musicVolume.getValue,
        member3270: 255
    });
    SoundManager.addBuss(BussType.MUSIC_LOGIN, undefined, 1, {
        member3269: options.loginVolume,
        member3268: options.loginVolume.getValue,
        member3270: 255
    });
    SoundManager.addBuss(BussType.AMBIENT, undefined, 0.8, {
        member3269: options.backgroundSoundVolume,
        member3268: options.backgroundSoundVolume.getValue,
        member3270: 255
    });
    SoundManager.addBuss(BussType.VOICEOVER, undefined, 1, {
        member3269: options.speechVolume,
        member3268: options.speechVolume.getValue,
        member3270: 255
    });
    SoundManager.addBuss(SubBussType.MUSIC_SUB, BussType.MUSIC, 1);
    SoundManager.addBuss(SubBussType.DIALOG_SUB, BussType.VOICEOVER, 1);
    SoundManager.addBuss(SubBussType.SFX_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.PLAYER_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.NPC_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.LOCATION_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.GENERAL_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.LOCATIONS_SUB, BussType.AMBIENT, 1);
    SoundManager.addBuss(SubBussType.LOCATION_GENERIC_SUB, SubBussType.LOCATIONS_SUB, 1);
    SoundManager.addBuss(SubBussType.LOCATION_RANDOM_SUB, SubBussType.LOCATIONS_SUB, 1);
    SoundManager.member3275(SubBussType.MUSIC_SUB).member3252(0.75);
    SoundManager.member3275(SubBussType.DIALOG_SUB).member3252(0.5);
};
var y = function (al, ak, aj) {
    vec3.subtract(al.position, ak, X);
    const am = aj * MapConstants.FINE_PER_TILE;
    if (vec3.length(X) > am) {
        return false;
    }
    return true;
};
var B = function (am) {
    for (let aj = 0; aj < D.length; aj++) {
        const al = D[aj];
        if (al.member3636() === SoundInstanceState.member3635) {
            al.member3303(am);
            return al;
        }
    }
    if (D.length >= af) {
        return undefined;
    }
    const ak = am.member3657();
    D.push(ak);
    return ak;
};
const K = function (ak, am) {
    const al = lruCache.find(ak);
    if (al !== null && al.member4015 === am) return al;
    for (let aj = 0; aj < h.length; aj++) {
        if (h[aj].member4010.member3658() === ak && h[aj].member4015 === am) {
            return h[aj];
        }
    }
};
const u = function (ak) {
    if (!S) {
        return;
    }
    if (ak === null || ak === undefined) {
        return;
    }
    for (let aj = 0; aj < ak.length; aj++) {
        t(ak[aj]);
    }
};
SoundSystem.member4018 = u;
var t = function (aj) {
    if (!S) {
        return;
    }
    if (aj < 0) {
        return;
    }
    e(aj, false);
};
SoundSystem.member4019 = t;
var e = function (ak, am) {
    if (am && !J) {
        return undefined;
    }
    let al = K(ak, am);
    if (al === undefined) {
        var aj;
        if (am) {
            aj = Js5Archive.JS5_AUDIOSTREAMS;
        } else {
            aj = Js5Archive.JS5_VORBIS;
        }
        al = SoundManager.member3991(Js5ResourceProvider, aj, ak, ah, am);
        al = {
            member4010: al,
            member4015: am
        };
        h.push(al);
    }
    return al;
};
var ah = function (an, al, ak, am) {
    for (let aj = 0; aj < h.length; aj++) {
        if (h[aj].member4010 === an) {
            h.splice(aj, 1);
            break;
        }
    }
    if (al !== undefined) {
        lruCache.put(
            {
                member4010: an,
                member4015: am
            },
            al,
            ak
        );
    }
};
var W = function (am) {
    const al = [];
    for (let aj = 0; aj < k.length; aj++) {
        const ak = k[aj].member3642();
        if (ak !== undefined && ak.type === am) {
            al.push(k[aj]);
        }
    }
    return al;
};
var ab = function (ak, aj, level, al) {
    this.member4021 = ak;
    this.member4025 = aj[0];
    this.member4026 = aj[1];
    this.member4027 = aj[2];
    this.level = level;
    ((this.width = al !== undefined ? al.member3982 : 0),
        (this.length = al !== undefined ? al.member3984 : 0),
        (this.member3985 = al !== undefined ? al.member3985 : 0),
        (this.maxDistance = al !== undefined ? al.maxDistance : 0),
        (this.member3324 = true));
    this.member4028 = [];
    this.member4029 = true;
};
var d = function (ak, aj, al) {
    this.member4021 = ak;
    this.member4022 = SoundSystem;
    this.type = aj;
    this.member3985 = al !== undefined ? al.member3985 : 0;
    this.maxDistance = al !== undefined ? al.maxDistance : 0;
};
var i = function (aJ, av, ay) {
    if (
        ay.member3314 === undefined ||
        ay.setPosition === undefined ||
        ay.member4025 === undefined ||
        ay.member4027 === undefined ||
        ay.member4026 === undefined ||
        ay.member3985 === undefined ||
        ay.maxDistance === undefined ||
        ay.width === undefined ||
        ay.length === undefined ||
        ay.setVelocity === undefined ||
        ay.member3315 === undefined ||
        ay.member3350 === undefined
    ) {
    }
    ay.setPosition(ay.member3314, aJ);
    ay.setVelocity(ay.member3314, av);
    const ar = ay.member4025;
    const ap = ay.member4027;
    const aG = ay.width * MapConstants.FINE_PER_TILE;
    const at = ay.length * MapConstants.FINE_PER_TILE;
    const au = ay.member3985 * MapConstants.FINE_PER_TILE;
    const aw = ay.maxDistance * MapConstants.FINE_PER_TILE;
    const aq = au + aw;
    const aC = au + aw;
    let az = 0;
    if (ay.member4032 === undefined) {
        ay.member4032 = vec3.create();
    }
    vec3.set(aa.position, ay.member4032);
    if (aa.level === ay.level) {
        if (ay.member4032[0] > ar - aq / 2 && ay.member4032[0] < ar + aq / 2) {
            if (ay.member4032[2] > ap - aC / 2 && ay.member4032[2] < ap + aC / 2) {
                const an = Math.abs(ay.member4032[0] - (ar + aq / 2));
                const am = Math.abs(ay.member4032[0] - (ar - aq / 2));
                const aB = Math.abs(ay.member4032[2] - (ap + aC / 2));
                const aA = Math.abs(ay.member4032[2] - (ap - aC / 2));
                const ak = aw - au;
                const aD = Math.min(an, am);
                const aI = Math.min(aB, aA);
                let aF = (1 / ak) * aD;
                let aE = (1 / ak) * aI;
                aF = Math.min(Math.max(aF, 0), 1);
                aE = Math.min(Math.max(aE, 0), 1);
                az = Math.min(aF, aE);
                if (ay.member3316 === true) {
                    const al = ay.member3317;
                    const ao = ay.member3318;
                    const aH = ao + (al - ao) * (1 / az);
                    ay.member3321(ay.member3314, aH, ay.member3319, 0);
                }
            }
        }
    }
    const aj = ay.member4028;
    aj.splice(0, aj.length);
    for (let aK = 0; aK < ay.member3350; aK++) {
        const ax = az;
        if (aK < aj.length) {
            aj[aK] = ax;
        } else {
            aj.push(ax);
        }
    }
    ay.member3315(ay.member3314, aj, ay);
};
var a = function (aA, aw, ak) {
    if (
        ak.member4021 === undefined ||
        ak.member3314 === undefined ||
        ak.setPosition === undefined ||
        ak.setVelocity === undefined ||
        ak.member3315 === undefined ||
        ak.member3985 === undefined ||
        ak.maxDistance === undefined ||
        ak.member3350 === undefined
    ) {
    }
    ak.setPosition(ak.member3314, aA);
    ak.setVelocity(ak.member3314, aw);
    if (ak.member4033 === undefined) {
        ak.member4033 = vec3.create();
    }
    if (ak.member4034 === undefined) {
        ak.member4034 = vec3.create();
    }
    if (ak.member4035 === undefined) {
        ak.member4035 = vec3.create();
    }
    if (ak.member4036 === undefined) {
        ak.member4036 = vec3.create();
    }
    var av = 0;
    let ax = 0;
    if (aa.level === ak.level) {
        vec3.set(aa.position, ak.member4034);
        vec3.set(P, ak.member4035);
        vec3.set(aA, ak.member4036);
        ak.member4034[1] = 0;
        ak.member4035[1] = 0;
        ak.member4036[1] = 0;
        vec3.subtract(ak.member4034, ak.member4036, ak.member4033);
        const au = ak.maxDistance * MapConstants.FINE_PER_TILE;
        const aj = vec3.length(ak.member4033);
        var av = 1 - (1 / au) * aj;
        if (av < 0 || av > 1) {
            av = Math.min(Math.max(av, 0), 1);
        }
        ax = av * av;
        if (ak.member3316 === true) {
            const am = ak.member3317;
            const ap = ak.member3318;
            var az: any = ap + (am - ap) * (aj / (ak.maxDistance * MapConstants.FINE_PER_TILE));
            ak.member3321(ak.member3314, az, ak.member3319, 0);
        }
        if (Y === true && ak.member4029 === true) {
            if (aj > A) {
                var az: any = E;
                const aq = c;
                const al = ag;
                if (aj < A + al) {
                    const at = aj - A;
                    const ao = 22000 - az;
                    az = az + (ao - (ao / al) * at);
                }
                ak.member3320(ak.member3314, az, aq, 0);
            } else {
                ak.member3320(ak.member3314, 22000, 0, 0);
            }
        }
    } else {
        ak.member3321(ak.member3314, 0, 0, 0);
    }
    const ar = ak.member4028;
    ar.splice(0, ar.length);
    for (let an = 0; an < ak.member3350; an++) {
        if (an < ar.length) {
            ar[an] = av;
        } else {
            ar.push(av);
        }
    }
    const ay = ak.member4021.member3642();
    ak.member3315(ak.member3314, ar, ak, ay !== undefined && ay.type === SoundType.member3753 ? 0.25 : undefined);
};
var U = function (aj) {
    if (!S) {
        return;
    }
    aj.member3644(SoundSystem);
    k.push(aj);
};
SoundSystem.member4037 = U;
