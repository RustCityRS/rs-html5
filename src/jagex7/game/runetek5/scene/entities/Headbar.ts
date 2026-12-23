// 858 bootstrap.cbo (module 466)
import type { HeadbarType } from '../../config/headbartype/HeadbarType';

export interface HeadbarUpdate {
    startCycle: number;
    startHealth: number;
    endHealth: number;
    duration: number;
}

export class Headbar {
    readonly type: HeadbarType;

    startCycle: number;
    startHealth: number;
    endHealth: number;
    duration: number;

    constructor(type: HeadbarType, update: HeadbarUpdate) {
        this.type = type;
        this.replace(update);
    }

    replace({ startCycle, startHealth, endHealth, duration }: HeadbarUpdate): void {
        this.startCycle = startCycle;
        this.startHealth = startHealth;
        this.endHealth = endHealth;
        this.duration = duration;
    }
}
