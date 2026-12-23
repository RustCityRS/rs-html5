// 858 bootstrap.beu (module 240)
import type { PlayerSkillXPTable } from './PlayerSkillXPTable';

export class PlayerSkill {
    readonly id: number;
    readonly maxLevel: number;
    readonly members: boolean;
    readonly active: boolean;
    readonly cappedLevel: number;
    readonly cappedXP: number;
    readonly table: PlayerSkillXPTable;
    readonly baseLevel: number;

    constructor(
        id: number,
        maxLevel: number,
        members: boolean,
        active: boolean,
        cappedLevel: number,
        table: PlayerSkillXPTable,
        baseLevel: number
    ) {
        this.id = id;
        this.maxLevel = maxLevel;
        this.members = members;
        this.active = active;
        this.table = table;
        this.baseLevel = baseLevel;
        this.cappedLevel = members ? cappedLevel : -1;
        this.cappedXP = members ? this.getFineXPFromLevel(cappedLevel) : -1;
    }

    getXPFromLevel(level: number): number {
        return this.table.getXPFromLevel(Math.min(level, this.maxLevel) - this.baseLevel);
    }

    getFineXPFromLevel(level: number): number {
        return this.getXPFromLevel(level) * 10;
    }

    getLevelFromXP(xp: number): number {
        return Math.min(this.maxLevel, this.table.getLevelFromXP(xp) + this.baseLevel);
    }

    getLevelFromFineXP(xp: number): number {
        return this.getLevelFromXP(xp / 10);
    }

    isCapped(): boolean {
        return this.cappedXP !== -1;
    }
}
