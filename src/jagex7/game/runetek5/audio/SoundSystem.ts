// 858 bootstrap.xt (module 356)
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { SpatialSound } from '../../../hal/audio/VoiceInstance';
import type { SoundBounds } from './SoundBounds';
import type { Camera } from '../camera/Camera';
import type { ClientPreferences } from '../clientoptions/ClientOptions';
import type { CoordFine } from '../../shared/movement/CoordFine';
import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import type { SoundInstance } from '../../../audio/SoundInstance';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { vec3 } from '../../../glMatrix/vec3';
import { mat4 } from '../../../glMatrix/mat4';
import { AudioChannelSettings } from '../../../hal/audio/AudioChannelSettings';
import { SoundManager, type SoundResource } from '../../../audio/SoundManager';
import { LRUCache } from '../../../datastructure/LRUCache';
import { BussType } from './BussType';
import { SubBussType } from './SubBussType';
import { SoundType } from './SoundType';
import { Js5Archive } from '../config/Js5Archive';
import { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { SoundShape } from './SoundShape';

const NORMAL_SOUND_RATE = 255;

type SoundRange = Pick<SoundBounds, 'maxDistance' | 'member3985'> & Partial<SoundBounds>;

interface CachedSound {
    member4010: SoundResource;
    member4015: boolean;
}

export class SoundSystem {
    static member4018(ak: ArrayLike<number>) {
        if (!S) {
            return;
        }
        if (ak === null || ak === undefined) {
            return;
        }
        for (let aj = 0; aj < ak.length; aj++) {
            SoundSystem.member4019(ak[aj]);
        }
    }

    static member4019(aj: number) {
        if (!S) {
            return;
        }
        if (aj < 0) {
            return;
        }
        e(aj, false);
    }

    static member4037(aj: SoundInstance) {
        if (!S) {
            return;
        }
        aj.setOwner(SoundSystem);
        k.push(aj);
    }

    static member3993(am: boolean, aj: number, an: number, ak: number, al: number) {
        Y = am;
        E = aj;
        c = an;
        A = ak;
        ag = al;
    }

    static member3994(ak: number, aj: SoundInstance, al: number) {
        if (!S) {
            return;
        }
        if (aj !== undefined && aj !== null) {
            aj.groupId = ak;
            if (al !== 0) {
                aj.setStartDelay(al, true);
            }
            SoundSystem.member4037(aj);
        }
    }

    static startGroup(al: number) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (ak.groupId !== undefined && ak.groupId == al) {
                if (!ak.releaseGroupDelay()) {
                    ak.start();
                }
            }
        }
    }

    static stopGroup(al: number) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (
                ak.groupId !== undefined &&
                ak.groupId == al &&
                ak.getState() !== SoundInstanceState.FINISHED &&
                ak.getState() !== SoundInstanceState.STOPPED
            ) {
                ak.stop();
            }
        }
    }

    static member3998(al: number) {
        if (!S) {
            return;
        }
        for (let aj = 0; aj < k.length; aj++) {
            const ak = k[aj];
            if (ak.groupId !== undefined && ak.groupId == al) {
                ak.preload();
            }
        }
    }

    static member3999() {
        N = !N;
        DebugMonitor.document.getElementById('tab_audio_debug_status').textContent = N ? 'ENABLED' : 'DISABLED';
        DebugMonitor.document.getElementById('tab_audio_debug_status').style.color = N ? 'green' : 'red';
    }

    static member4000(aj: boolean) {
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

    static init(
        am: number,
        al: number,
        _options: ClientPreferences,
        _onSongPreloaded?: (id: number) => void,
        _onSongEnd?: (id: number) => void
    ) {
        BrowserRuntime.getPrefixedProperty(document, 'audioContext');
        af = am;
        options = _options;

        b = vec3.create();
        z = vec3.create();
        viewMatrix = mat4.create();
        const aj = new AudioChannelSettings();
        aj.setDefaults();
        S = SoundManager.init(aj);
        if (S) {
            v();
            lruCache = new LRUCache<CachedSound>({
                cacheSize: al
            });
        }
        onSongPreloaded = _onSongPreloaded;
        onSongEnd = _onSongEnd;
    }

    static addBuss(aj: number, al: number, am: number) {
        if (SoundManager.getBuss(aj) !== undefined) {
            return;
        }
        const ak = (1 / 65535) * am;
        SoundManager.addBuss(aj, al == 255 ? -1 : al, ak);
    }

    static setMixBussLevel(aj: number, am: number) {
        const al = SoundManager.getBuss(aj);
        if (al !== undefined) {
            const ak = (1 / 65535) * am;
            al.setVolume(ak);
        }
    }

    static member4009(al: number, am: boolean, aj: number, ak: number, filterGain = 1) {
        const an = SoundManager.getBuss(al);
        if (an !== undefined) {
            an.setLowPassFilter(am, aj, ak, filterGain);
        }
    }

    static member3274(aj: number) {}

    static service(aj: Camera, aq: CoordFine) {
        if (!S) {
            return;
        }
        listener = aq;
        SoundManager.update();
        if (aj.ready()) {
            aj.getCameraPosition(b);
            aj.getViewDirection(z);
            aj.getViewMatrix(viewMatrix);
            SoundManager.updateListener(b, z);
        }
        for (let ao = 0; ao < h.length; ao++) {
            h[ao].member4010.updateData();
        }
        if (O !== null && G === false) {
            if (O.getState() === SoundInstanceState.READY) {
                if (onSongPreloaded !== undefined) {
                    onSongPreloaded(O.getResource().getId());
                }
                G = true;
            }
        }
        for (let ao = 0; ao < k.length; ao++) {
            const al = k[ao];
            al.tickStartDelay();
            al.tickPause();
            al.updateData();
            if (al.getState() === SoundInstanceState.FINISHED || al.getState() === SoundInstanceState.STOPPED) {
                if (al === s) {
                    s = undefined;
                    o = false;
                    al.release();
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
                        if (al.getBussId() === SubBussType.MUSIC_SUB) {
                            onSongEnd?.(al.getResource().getId());
                        }
                    }
                    al.release();
                    k.splice(ao, 1);
                    --ao;
                }
            }
        }
        let an = af;
        for (let ao = 0; ao < D.length; ao++) {
            const am = D[ao].getState();
            if (am !== SoundInstanceState.RELEASED) {
                --an;
            }
        }
    }

    static member4012(aj: SoundInstance) {
        if (aj === undefined) {
            return;
        }
        const ak = aj.getProperties();
        if (ak.type === SoundType.member3753) {
            aj.stop();
        } else {
            aj.stop();
        }
    }

    static member4013(aj: SoundInstance) {
        if (aj === undefined) {
            return;
        }
        const ak = aj.getProperties();
        if (ak.is3D) {
            if (inHearingRange(aj.getPosition(), ak.maxDistance)) {
                if (aj.groupId == undefined) {
                    aj.start();
                }
            }
        }
    }

    static member4014(aj: SoundInstance) {}

    static member4016(aj: boolean) {
        J = aj;
        if (!J) {
            SoundSystem.stopSong(true);
        }
    }

    static playSong(ak: number, aj?: boolean | number) {
        SoundSystem.member4020(ak, aj, 255, false, 0, 0, 0, 0, 0);
    }

    static member4020(
        ak: number,
        az: boolean | number | undefined,
        au: number,
        ap: boolean,
        ar: number,
        ax: number,
        aw: number,
        ao: number,
        at: number,
        soundShapeParameters?: SoundRange
    ) {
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
            currentSong?.getResource().getId() === ak &&
            currentSong.getBussId() === buss &&
            currentSong.getState() < SoundInstanceState.FADING_OUT
        ) {
            return;
        }
        const aj = W(SoundType.member3761);
        for (let aC = 0; aC < aj.length; aC++) {
            if (aj[aC] !== O) {
                aj[aC].stop(2);
            }
        }
        if (O != null && O.getResource().getId() === ak) {
            O.setBussId(buss);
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
        aB.setBussId(buss);
        aB.setVolume(au / 255);
        aB.setLoop(false, 0);
        const am = {
            member4021: aB,
            member4022: SoundSystem,
            type: SoundType.member3761
        };
        aB.setProperties(am);
        if (ap) {
            aB.setSpatial(true);
            const al = vec3.create();
            al[0] = ax;
            al[2] = aw;
            aB.setPosition(al);
            const an = ao * MapConstants.FINE_PER_TILE;
            const aq = at * MapConstants.FINE_PER_TILE;
            aB.setDistanceRange(an, aq);
            const ay = new SpatialParameters(aB, ar, soundShapeParameters ?? { member3985: ao, maxDistance: at });
            aB.setSpatialUpdate(updateRadialSound, ay);
        }
        aB.start();
        currentSong = aB;
        SoundSystem.member4037(aB);
        if (onSongPreloaded !== undefined) {
            onSongPreloaded(ak);
        }
    }

    static preloadSong(al: number, aj: number) {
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
        ak.setBussId(SubBussType.MUSIC_SUB);
        ak.setVolume(aj / 255);
        ak.setLoop(false, 0);
        const am = {
            member4021: ak,
            member4022: SoundSystem,
            type: SoundType.member3761
        };
        ak.setProperties(am);
        ak.preload();
        if (O !== null) {
            O.stop();
        }
        O = ak;
        G = false;
        SoundSystem.member4037(ak);
    }

    static stopSong(al: boolean) {
        if (!S) {
            return;
        }
        if (!Q) {
            return;
        }
        const ak = W(SoundType.member3761);
        for (let aj = 0; aj < ak.length; aj++) {
            const am = ak[aj].getResource().getId();
            ak[aj].stop(2);
            if (onSongEnd !== undefined && al) {
                onSongEnd(am);
            }
        }
        currentSong = undefined;
        O = null;
        ae = -1;
    }

    static playJingle(al: number, aq?: number) {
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
                    ap[aj].pauseForTicks(150);
                }
            }
            ae = currentSong?.getResource().getId() ?? -1;
            const ao = e(al, true);
            if (ao === undefined) {
                return;
            }
            const an = ao.member4010;
            const ak = B(an);
            if (ak === undefined) {
                return;
            }
            ak.setBussId(SubBussType.MUSIC_SUB);
            ak.setVolume(1);
            ak.setLoop(false, 0);
            const am = {
                member4021: ak,
                member4022: SoundSystem,
                type: SoundType.member3761
            };
            ak.setProperties(am);
            ak.start();
            o = true;
            s = ak;
            SoundSystem.member4037(ak);
        }
    }

    static createSound(
        type: number,
        id: number,
        loops: number,
        volume: number,
        bussId: number,
        owner: object,
        shape: number = SoundShape.member3893,
        bounds: SoundRange | undefined,
        position: Float32Array | null | undefined,
        level: number = 0,
        rate: number = NORMAL_SOUND_RATE,
        _groupId?: number
    ): SoundInstance | undefined {
        if (!S || id < 0 || id === 65535) {
            return undefined;
        }
        const spatial = shape !== SoundShape.member3893;
        level = Math.max(level, 0);
        if (spatial && (!position || !bounds || listener?.level !== level || !inHearingRange(position, bounds.maxDistance))) {
            return undefined;
        }

        const cached = e(id, false);
        if (!cached) {
            return undefined;
        }
        const sound = B(cached.member4010);
        if (!sound) {
            return undefined;
        }
        sound.setBussId(bussId ?? SubBussType.SFX_SUB);
        sound.setOwner(owner);
        if (spatial && position && bounds) {
            sound.setSpatial(true);
            sound.setPosition(position);
            sound.setDistanceRange(bounds.member3985 * MapConstants.FINE_PER_TILE, bounds.maxDistance * MapConstants.FINE_PER_TILE);
            const parameters = new SpatialParameters(sound, level, bounds);
            parameters.usePanner = shape !== SoundShape.member3891 && shape !== SoundShape.member3892;
            const rectangular = shape === SoundShape.member3890 || shape === SoundShape.member3892;
            sound.setSpatialUpdate(rectangular ? updateRectangularSound : updateRadialSound, parameters);
        }
        sound.setVolume(Math.max(0, Math.min(volume, 255)) / 255);
        // Convert the client pitch once. An absent or zero rate means normal speed.
        sound.setPlaybackRate(Number.isFinite(rate) && rate > 0 ? rate / NORMAL_SOUND_RATE : 1);
        sound.setLoop(loops > 1 || loops < 0, loops > 0 ? loops - 1 : loops);
        sound.setProperties(new SoundMetadata(sound, type, bounds));
        return sound;
    }

    static playSound(
        ak: number,
        au: number,
        ap: number,
        al: number,
        an: number,
        aj: number,
        ar: SoundRange,
        av: Float32Array | null,
        am: number,
        aq: number,
        at?: number
    ): void {
        if (!S) {
            return undefined;
        }
        const ao = SoundSystem.createSound(ak, au, ap, al, an, SoundSystem, aj, ar, av, am, aq);
        if (ao !== null && ao !== undefined) {
            if (at === 0) {
                ao.start();
            } else {
                ao.setStartDelay(at, false);
            }
            SoundSystem.member4037(ao);
        }
    }

    static member4038(ao: number, aq?: boolean) {
        if (!S) {
            return;
        }
        let am: SoundInstance[];
        if (aq === undefined || aq === false) {
            am = k;
        } else {
            am = D;
        }
        for (let aj = 0; aj < am.length; aj++) {
            const ap = am[aj];
            const ak = ap.getState();
            const an = ap.getBussId();
            const al = SoundManager.areBussesRelated(an, ao);
            if (al && ak === SoundInstanceState.PLAYING) {
                ap.stop(0.15);
            }
        }
    }

    static mainDraw(al: number, ak: number, aj: number) {}
}
let N = false;
let Q = true;
let F = false;
let I = false;
let C = false;
let q = false;
let r = false;
let j = false;
let ad = false;
let ai = false;
let S = false;
let onSongEnd: ((id: number) => void) | undefined;
let onSongPreloaded: ((id: number) => void) | undefined;

let o = false;
let s: SoundInstance | undefined;
let currentSong: SoundInstance | undefined;
let ae: number | undefined;
let E = 4000;
let c = 2;
let A = 7 * MapConstants.FINE_PER_TILE;
let ag = 15 * MapConstants.FINE_PER_TILE;
let Y = false;
let O: SoundInstance | null = null;
let G = false;
let af = 32;

const k: SoundInstance[] = [];
const D: SoundInstance[] = [];
const h: CachedSound[] = [];
let options: ClientPreferences;
let b: Float32Array;
let listener: CoordFine | undefined;
let z: Float32Array;
let viewMatrix: Float32Array;
let lruCache: LRUCache<CachedSound>;

let J = true;

function v() {
    SoundManager.addBuss(BussType.SFX, undefined, 0.5, {
        preference: options.soundVolume,
        readVolume: () => options.soundVolume.getValue(),
        maxVolume: 255
    });
    SoundManager.addBuss(BussType.MUSIC, undefined, 1, {
        preference: options.musicVolume,
        readVolume: () => options.musicVolume.getValue(),
        maxVolume: 255
    });
    SoundManager.addBuss(BussType.MUSIC_LOGIN, undefined, 1, {
        preference: options.loginVolume,
        readVolume: () => options.loginVolume.getValue(),
        maxVolume: 255
    });
    SoundManager.addBuss(BussType.AMBIENT, undefined, 0.8, {
        preference: options.backgroundSoundVolume,
        readVolume: () => options.backgroundSoundVolume.getValue(),
        maxVolume: 255
    });
    SoundManager.addBuss(BussType.VOICEOVER, undefined, 1, {
        preference: options.speechVolume,
        readVolume: () => options.speechVolume.getValue(),
        maxVolume: 255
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
    SoundManager.getBuss(SubBussType.MUSIC_SUB).setVolume(0.75);
    SoundManager.getBuss(SubBussType.DIALOG_SUB).setVolume(0.5);
}

function inHearingRange(position: Float32Array, range: number): boolean {
    if (!listener || range <= 0) {
        return false;
    }
    const dx = listener.position[0] - position[0];
    const dz = listener.position[2] - position[2];
    const radius = range * MapConstants.FINE_PER_TILE;
    return dx * dx + dz * dz < radius * radius;
}

function B(am: SoundResource) {
    for (let aj = 0; aj < D.length; aj++) {
        const al = D[aj];
        if (al.getState() === SoundInstanceState.RELEASED) {
            al.resetForPlayback(am);
            return al;
        }
    }
    if (D.length >= af) {
        return undefined;
    }
    const ak = am.createInstance();
    D.push(ak);
    return ak;
}
function K(ak: number, am: boolean) {
    const al = lruCache.find(ak);
    if (al !== null && al.member4015 === am) {
        return al;
    }
    for (let aj = 0; aj < h.length; aj++) {
        if (h[aj].member4010.getId() === ak && h[aj].member4015 === am) {
            return h[aj];
        }
    }
}

function e(ak: number, am: boolean) {
    if (am && !J) {
        return undefined;
    }
    let al = K(ak, am);
    if (al === undefined) {
        let aj: Js5ArchiveSettings;
        if (am) {
            aj = Js5Archive.JS5_AUDIOSTREAMS;
        } else {
            aj = Js5Archive.JS5_VORBIS;
        }
        const resource = SoundManager.createResource(Js5ResourceProvider, aj, ak, ah, am);
        al = {
            member4010: resource,
            member4015: am
        };
        h.push(al);
    }
    return al;
}
function ah(an: SoundResource, al: number | undefined, ak: number, am: boolean) {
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
}
function W(am: number) {
    const al: SoundInstance[] = [];
    for (let aj = 0; aj < k.length; aj++) {
        const ak = k[aj].getProperties();
        if (ak !== undefined && ak.type === am) {
            al.push(k[aj]);
        }
    }
    return al;
}

class SpatialParameters {
    readonly sound: SoundInstance;
    readonly level: number;
    readonly innerRadius: number;
    readonly outerRadius: number;
    readonly gains: number[] = [];

    usePanner = true;

    constructor(sound: SoundInstance, level: number, bounds: SoundRange) {
        this.sound = sound;
        this.level = level;
        this.innerRadius = bounds.member3985 * MapConstants.FINE_PER_TILE;
        this.outerRadius = bounds.maxDistance * MapConstants.FINE_PER_TILE;
    }
}

class SoundMetadata {
    readonly member4021: SoundInstance;
    readonly member4022 = SoundSystem;
    readonly type: number;
    readonly member3985: number;
    readonly maxDistance: number;

    constructor(sound: SoundInstance, type: number, bounds?: SoundRange) {
        this.member4021 = sound;
        this.type = type;
        this.member3985 = bounds !== undefined ? bounds.member3985 : 0;
        this.maxDistance = bounds !== undefined ? bounds.maxDistance : 0;
    }
}

function setSpatialGain(parameters: SpatialParameters & SpatialSound, gain: number): void {
    const { nodes, gains, outputChannels, sound } = parameters;
    for (let channel = 0; channel < outputChannels; channel++) {
        gains[channel] = gain;
    }
    const ambient = sound.getProperties()?.type === SoundType.member3753;
    parameters.setChannelGains(nodes, gains, parameters, ambient ? 0.25 : undefined);
}

function updateRectangularSound(position: Float32Array, velocity: Float32Array, parameters: SpatialParameters & SpatialSound): void {
    const { nodes, level, innerRadius, outerRadius } = parameters;
    parameters.setPosition(nodes, position);
    parameters.setVelocity(nodes, velocity);
    let gain = 0;
    if (listener && listener.level === level) {
        const dx = Math.abs(listener.position[0] - position[0]);
        const dz = Math.abs(listener.position[2] - position[2]);
        const edge = (innerRadius + outerRadius) / 2 - Math.max(dx, dz);
        if (edge > 0) {
            gain = outerRadius > innerRadius ? Math.min(1, edge / (outerRadius - innerRadius)) : 1;
        }
        if (parameters.highPassEnabled) {
            const frequency = parameters.nearFrequency + (parameters.farFrequency - parameters.nearFrequency) * (1 - gain);
            parameters.setHighPass(nodes, frequency, parameters.resonance, 0);
        }
    }
    setSpatialGain(parameters, gain);
}

function updateRadialSound(position: Float32Array, velocity: Float32Array, parameters: SpatialParameters & SpatialSound): void {
    const { nodes, level, innerRadius, outerRadius } = parameters;
    parameters.setPosition(nodes, position);
    parameters.setVelocity(nodes, velocity);
    let gain = 0;
    if (listener && listener.level === level && outerRadius > 0) {
        const distance = Math.hypot(listener.position[0] - position[0], listener.position[2] - position[2]);
        if (distance < outerRadius) {
            gain = distance <= innerRadius ? 1 : (outerRadius - distance) / (outerRadius - innerRadius);
        }
        if (parameters.highPassEnabled) {
            const frequency =
                parameters.nearFrequency + (parameters.farFrequency - parameters.nearFrequency) * Math.min(1, distance / outerRadius);
            parameters.setHighPass(nodes, frequency, parameters.resonance, 0);
        }
        if (Y) {
            const fade = distance <= A ? 0 : ag > 0 ? Math.min(1, (distance - A) / ag) : 1;
            parameters.setLowPass(nodes, 22000 + (E - 22000) * fade, fade > 0 ? c : 0, 0);
        }
    }
    setSpatialGain(parameters, gain);
}
