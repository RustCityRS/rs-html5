// 858 bootstrap.cbx (module 244)
import type { PlayerSkill } from '../config/defaults/PlayerSkill';
import { SkillMembership } from './SkillMembership';

const a = 2000000000;

export class PlayerStat {
    private readonly skill: PlayerSkill;

    private xp: number = 0;

    private readonly fineXP: boolean;

    private xpLevel: number = 1;
    private level: number = 1;

    constructor(options: { member2972: PlayerSkill; member2973: boolean }) {
        this.skill = options.member2972;
        this.fineXP = options.member2973;
    }

    member2974() {
        return this.xp;
    }

    member2975(u: SkillMembership) {
        if (u === SkillMembership.member2970 && this.skill.members && this.skill.isCapped()) {
            let t = this.skill.cappedXP;
            if (!this.fineXP) {
                t /= 10;
            }
            if (this.xp > t) {
                return t;
            }
        }
        return this.xp;
    }

    member2976(t: number) {
        this.xp = t;
        if (this.xp < 0) {
            this.xp = 0;
        } else if (this.fineXP && this.xp > a) {
            this.xp = a;
        } else if (!this.fineXP && this.xp > a / 10) {
            this.xp = a / 10;
        }
        this.updateXPLevel();
    }

    member2977(t: SkillMembership) {
        if (t === SkillMembership.member2970 && this.skill.members && this.skill.isCapped()) {
            const u = this.skill.cappedLevel;
            if (this.xpLevel > u) {
                return u;
            }
        }
        return this.xpLevel;
    }

    member2978() {
        return this.level;
    }

    member2979(t: number) {
        this.level = t;
    }

    member2980() {
        return this.xpLevel;
    }

    private updateXPLevel() {
        if (this.fineXP) {
            this.xpLevel = this.skill.getLevelFromFineXP(this.xp);
        } else {
            this.xpLevel = this.skill.getLevelFromXP(this.xp);
        }
    }
}
