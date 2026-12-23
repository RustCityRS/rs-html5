// 858 f.dqn, g.ezv, bootstrap.bve (module 183)
import type { Packet } from '../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';

export class ParticleRawLoader {
    static member2039() {
        return emitterCount;
    }

    static member2040() {
        return groupFileArrayLength;
    }

    static member2041() {
        return emitters;
    }

    static member2042() {
        return effectorGroupLength;
    }

    static member2043() {
        return effectors;
    }

    static init(provider: typeof Js5ResourceProvider, settings: Js5ArchiveSettings, emitterGroupId: number, effectorGroupId: number) {
        resources = provider;
        archive = settings;
        emitterGroup = emitterGroupId;
        effectorGroup = effectorGroupId;
    }

    static destroy() {
        emitterCount = 0;
        groupFileArrayLength = 0;
        emitters = null;
        effectorCount = 0;
        effectorGroupLength = 0;
        effectors = null;
    }

    static member2044(id: number) {
        return emitters[id];
    }

    static service() {
        let groupReady: boolean | undefined;
        let file: Packet | undefined | null;

        if (!resources.indexReady(archive)) {
            return false;
        }
        let ready = true;
        if (emitters === null) {
            groupReady = resources.groupReady(archive, emitterGroup);
            if (groupReady) {
                groupFileArrayLength = resources.getIndex(archive).getGroupFileArrayLength(emitterGroup);
                emitters = new Array(groupFileArrayLength + 1);
                for (let o = 0; o < groupFileArrayLength; o++) {
                    file = resources.getFile(archive, emitterGroup, o, Js5FetchPriority.COPY);
                    if (file !== undefined) {
                        emitters[o] = new ParticleEmitterRaw(file);
                        emitterCount++;
                    }
                }
            } else {
                ready = false;
            }
        }
        if (effectors === null) {
            groupReady = resources.groupReady(archive, effectorGroup);
            if (groupReady) {
                effectorGroupLength = resources.getIndex(archive).getGroupFileArrayLength(effectorGroup);
                effectors = new Array(effectorGroupLength + 1);
                for (let o = 0; o < effectorGroupLength; o++) {
                    file = resources.getFile(archive, effectorGroup, o, Js5FetchPriority.COPY);
                    if (file !== undefined) {
                        effectors[o] = new ParticleEffectorRaw(file);
                        effectorCount++;
                    }
                }
            } else {
                ready = false;
            }
        }
        return ready;
    }
}
let resources: typeof Js5ResourceProvider;
let archive: Js5ArchiveSettings;
let emitterGroup: number;
let effectorGroup: number;
let emitterCount = 0;
let groupFileArrayLength = 0;
let emitters: (ParticleEmitterRaw | undefined)[] | null = null;
let effectorCount = 0;
let effectorGroupLength = 0;
let effectors: (ParticleEffectorRaw | undefined)[] | null = null;
