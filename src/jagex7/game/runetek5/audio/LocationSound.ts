import type { LocType } from '../config/loctype/LocType';
import type { Entity } from '../scene/Entity';
import { SoundSystem } from './SoundSystem';
import { SoundType } from './SoundType';
import { SubBussType } from './SubBussType';

function validSoundId(id: number): boolean {
    return id >= 0 && id !== 0xffff;
}

function locationRate(minRate: number, maxRate: number): number {
    if (maxRate <= minRate) {
        return minRate;
    }
    return minRate + Math.floor(Math.random() * (maxRate - minRate));
}

export class LocationSound {
    readonly config: LocType;
    readonly position: Float32Array;
    readonly level: number;

    private readonly ambientId: number;
    private readonly randomIds: number[];

    private nextRandomTime = 0;

    constructor(config: LocType, position: Float32Array, level: number) {
        this.config = config;
        this.position = position;
        this.level = level;
        this.ambientId = config.getBackgroundSound();
        this.randomIds = Array.from(config.getBackgroundSoundRandom() ?? []).filter(validSoundId);
    }

    static hasSound(config: LocType): boolean {
        return validSoundId(config.getBackgroundSound()) || config.getBackgroundSoundRandom()?.some(validSoundId) === true;
    }

    update(owner: Entity, index: number, now: number): void {
        // Two fires can share a sample but need independent positions and timers.
        const loopSlot = index * 2;
        const randomSlot = loopSlot + 1;
        if (validSoundId(this.ambientId) && !owner.member4097(loopSlot)) {
            this.start(owner, this.ambientId, loopSlot, false);
        }
        if (!this.randomIds.length || now < this.nextRandomTime || owner.member4097(randomSlot)) {
            return;
        }
        const id = this.randomIds[Math.floor(Math.random() * this.randomIds.length)];
        if (this.start(owner, id, randomSlot, true)) {
            const min = this.config.getBackgroundSoundMinDelay();
            const max = this.config.getBackgroundSoundMaxDelay();
            this.nextRandomTime = now + Math.floor(min + Math.random() * (max - min));
        }
    }

    private start(owner: Entity, id: number, slot: number, random: boolean): boolean {
        const config = this.config;
        const sound = SoundSystem.createSound(
            random ? SoundType.member3754 : SoundType.member3753,
            id,
            random ? 0 : -1,
            config.getBackgroundSoundVolume(),
            random ? SubBussType.LOCATION_RANDOM_SUB : SubBussType.LOCATION_GENERIC_SUB,
            owner,
            random ? config.getRandomSoundShape() : config.getBackgroundSoundShape(),
            {
                member3985: config.getBackgroundSoundSize(),
                maxDistance: config.getBackgroundSoundRange() + config.getBackgroundSoundSize()
            },
            this.position,
            this.level,
            random ? locationRate(config.getBackgroundSoundMinRate(), config.getBackgroundSoundMaxRate()) : undefined
        );
        if (sound === undefined) {
            return false;
        }
        sound.setHighPassFilter(
            Boolean(random ? config.getRandomSoundFilterEnabled() : config.getBackgroundSoundFilterEnabled()),
            random ? config.getRandomSoundFilterFarFrequency() : config.getBackgroundSoundFilterFarFrequency(),
            random ? config.getRandomSoundFilterNearFrequency() : config.getBackgroundSoundFilterNearFrequency(),
            random ? config.getRandomSoundFilterQ() : config.getBackgroundSoundFilterQ()
        );
        sound.start();
        owner.member4099(sound, slot);
        return true;
    }
}
