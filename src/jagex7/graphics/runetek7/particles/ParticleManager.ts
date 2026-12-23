// 858 f.dky, g.eru, bootstrap.bkc (module 185)
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { ParticleEffectorTemplate, type EffectorData } from './ParticleEffectorTemplate';
import { Particle } from './Particle';
import type { ParticleSystem } from './ParticleSystem';
import { MaterialManager } from '../materials/MaterialManager';
import { ParticleConstants } from './ParticleConstants';

interface ParticleSource {
    js5ResourceProvider: typeof Js5ResourceProvider;
    configParticleJs5: Js5ArchiveSettings;
    member2048: number;
    member2049: number;
}
interface ParticleSnapshot {
    js5ResourceProvider?: undefined;
    member2050: number;
    member2051: number;
    member2052: Uint32Array[];
    member2053: number;
    member2054: EffectorData[];
}
function hasResources(client: ParticleSource | ParticleSnapshot): client is ParticleSource {
    return client.js5ResourceProvider !== undefined;
}

function restoreTemplates<T, U>(data: T[], length: number, unpack: (value: T) => U): U[] {
    // Worker messages transfer ownership of the sparse arrays to this manager.
    const entries: (T | U)[] = data;
    for (let index = 0; index < length; index++) {
        if (data[index] !== undefined) {
            entries[index] = unpack(data[index]);
        }
    }
    return entries as U[];
}

export class ParticleManager {
    static readonly member2045: number = 4096;

    static member2039() {
        return d;
    }

    static member2046() {
        return g;
    }

    static init(client: ParticleSource | ParticleSnapshot) {
        if (hasResources(client)) {
            t = ParticleRawLoader;
            t.init(client.js5ResourceProvider, client.configParticleJs5, client.member2048, client.member2049);
        } else {
            d = client.member2050;
            c = client.member2051;
            b = restoreTemplates(client.member2052, c, (member680) => new ParticleEmitterTemplate({ member680 }));
            a = client.member2053;
            s = restoreTemplates(client.member2054, a, (member680) => new ParticleEffectorTemplate({ member680 }));
        }
    }

    static serialize(): ParticleSnapshot {
        const y = new Array<Uint32Array>(c);
        const x = new Array<EffectorData>(a);
        for (let v = 0; v < c; v++) {
            if (b[v] !== undefined) {
                y[v] = b[v].serialize();
            }
        }
        for (let v = 0; v < a; v++) {
            if (s[v] !== undefined) {
                x[v] = s[v].serialize();
            }
        }
        return {
            member2050: d,
            member2051: c,
            member2052: y,
            member2053: a,
            member2054: x
        };
    }

    static member2055() {
        return b !== null && s !== null;
    }

    static member2030(v: number) {
        if (b === null) {
            throw new Error('1331 ');
        }
        return b[v];
    }

    static member2056(v: number) {
        if (s === null) {
            throw new Error('1332 ');
        }
        return s[v];
    }

    static member2057(v: ParticleSystem) {
        m.member2038(v);
    }

    static member2058(v: ParticleSystem) {
        m.removeItem(v);
    }

    static member2059(v: number) {
        return k[v];
    }

    static member2060() {
        if (g > 0) {
            const v = r[--g];
            return k[v];
        } else {
            if (u === i) {
                return undefined;
            }
            const x = u++;
            const y = (k[x] = new Particle(x));
            return y;
        }
    }

    static member2061(v: Particle) {
        r[g++] = v.getID();
    }

    static mainLogic() {
        q = 0;
        d = 0;
        for (let D = m.getFirst(); D !== undefined; D = m.getNext()) {
            D.mainLogic();
            q += D.member2062();
            d += D.member2039();
        }
        if (b === null) {
            const I = t.service() && MaterialManager.hasMaterials();
            if (I) {
                c = t.member2040();
                d = t.member2039();
                const rawEmitters = t.member2041();
                b = new Array(c);
                for (let emitterId = 0; emitterId < c; emitterId++) {
                    const raw = rawEmitters[emitterId];
                    if (raw !== undefined) {
                        const minArgb = raw.getMinColour();
                        let minColour = ((minArgb << 8) & 4294967040) | ((minArgb >> 24) & 255);
                        const maxArgb = raw.getMaxColour();
                        let maxColour = ((maxArgb << 8) & 4294967040) | ((maxArgb >> 24) & 255);
                        if ((minColour & 255) === 0 && (maxColour & 255) === 0) {
                            minColour |= 255;
                            maxColour |= 255;
                        }
                        const targetArgb = raw.getColourTarget();
                        let colourTarget = undefined;
                        if (targetArgb !== undefined) {
                            if (minArgb !== maxArgb || minArgb !== targetArgb) {
                                colourTarget = ((targetArgb << 8) & 4294967040) | ((targetArgb >> 24) & 255);
                            }
                        }
                        const minEmitRate = (raw.getMinEmitRate() * 50) / 64;
                        const maxEmitRate = (raw.getMaxEmitRate() * 50) / 64;
                        const minLifetime = raw.getMinLifetime();
                        const maxLifetime = raw.getMaxLifetime();
                        const minSize = raw.getMinSize() * 4;
                        const maxSize = raw.getMaxSize() * 4;
                        let sizeTarget = raw.getSizeTarget();
                        if (sizeTarget !== undefined) {
                            sizeTarget *= 4;
                            if (minSize === maxSize && minSize === sizeTarget) {
                                sizeTarget = undefined;
                            }
                        }
                        const minSpeed = (raw.getMinSpeed() * 4 * 50) / 1048576;
                        const maxSpeed = (raw.getMaxSpeed() * 4 * 50) / 1048576;
                        let speedTarget = raw.getSpeedTarget();
                        if (speedTarget !== undefined) {
                            speedTarget = (speedTarget * 4 * 50) / 1048576;
                            if (minSpeed === maxSpeed && minSpeed === speedTarget) {
                                speedTarget = undefined;
                            }
                        }
                        let dragStrength = raw.getDragStrength();
                        if (dragStrength !== undefined) {
                            dragStrength = (dragStrength * 4 * 2) / (4096 * 50);
                            if (raw.getDragMode() !== ParticleConstants.member621) {
                                dragStrength = (dragStrength * 4) / 1024;
                            }
                        }
                        const minAngularVelocity = raw.getMinAngularVelocity() * 50;
                        const maxAngularVelocity = raw.getMaxAngularVelocity() * 50;
                        let speedRampDuration = undefined;
                        if (speedTarget !== undefined) {
                            speedRampDuration = (maxLifetime * raw.getSpeedRampPercent()) / 100;
                        }
                        let sizeRampDuration = undefined;
                        if (sizeTarget !== undefined) {
                            sizeRampDuration = (maxLifetime * raw.getSizeRampPercent()) / 100;
                        }
                        let colourRampDuration = undefined;
                        let alphaRampDuration = undefined;
                        if (colourTarget !== undefined) {
                            colourRampDuration = (maxLifetime * raw.getColourRampPercent()) / 100;
                            alphaRampDuration = (maxLifetime * raw.getAlphaRampPercent()) / 100;
                        }
                        b[emitterId] = new ParticleEmitterTemplate({
                            myID: emitterId,
                            minYaw: raw.getMinYaw(),
                            maxYaw: raw.getMaxYaw(),
                            minPitch: raw.getMinPitch(),
                            maxPitch: raw.getMaxPitch(),
                            minEmitRate,
                            maxEmitRate,
                            prewarmSteps: raw.getPrewarmSteps(),
                            minLifetime,
                            maxLifetime,
                            minSpeed,
                            maxSpeed,
                            speedTarget,
                            speedRampDuration,
                            dragMode: raw.getDragMode(),
                            dragStrength,
                            minSize,
                            maxSize,
                            sizeTarget,
                            sizeRampDuration,
                            minColour,
                            maxColour,
                            sharedColourRandom: raw.usesSharedColourRandom(),
                            colourTarget,
                            colourRampDuration,
                            alphaRampDuration,
                            textureID: raw.getMaterial(),
                            delayInverted: raw.isDelayInverted(),
                            drawFlagA: raw.getDrawFlagA(),
                            hideFace: raw.hidesFace(),
                            minAngularVelocity,
                            maxAngularVelocity,
                            minAngle: raw.getMinAngle(),
                            maxAngle: raw.getMaxAngle(),
                            angleSteps: raw.getAngleSteps(),
                            globalEffectorIds: raw.getGlobalEffectorIds()
                        });
                    }
                }
                a = t.member2042();
                const C = t.member2043();
                s = new Array(a);
                for (let aa = 0; aa < a; aa++) {
                    const T = C[aa];
                    if (T !== undefined) {
                        const P = T.member1953();
                        P[0] = (P[0] * 50 * 50 * 0.5) / 1048576;
                        P[1] = -(P[1] * 50 * 50 * 0.5) / 1048576;
                        P[2] = (P[2] * 50 * 50 * 0.5) / 1048576;
                        s[aa] = new ParticleEffectorTemplate({
                            myID: aa,
                            member1947: P,
                            member1950: T.member1954()
                        });
                    }
                }
                t.destroy();
                t = null;
            }
        }
    }
}
let t: typeof ParticleRawLoader | null;
let d: number;
let c: number;
let b: ParticleEmitterTemplate[] | null = null;
let a: number;
let s: ParticleEffectorTemplate[] | null = null;
const i = ParticleManager.member2045;
let u = 0;
const k = new Array<Particle>(i);
const m = new IndexedList<ParticleSystem>();
let q = 0;
d = 0;
const r = new Uint32Array(i);
let g = 0;
