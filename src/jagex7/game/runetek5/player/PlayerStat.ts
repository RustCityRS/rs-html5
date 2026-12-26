import type { PlayerSkill } from '../config/defaults/PlayerSkill';
import { SkillMembership } from './SkillMembership';

// 858 obf: bootstrap.cbx.a
const field_3036 = 2e9;

// 858 obf: bootstrap.cbx
export class PlayerStat {
    readonly #field_1: PlayerSkill;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 858 obf: bootstrap.cbx.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cbm
        skill: PlayerSkill;
        // 858 obf: bootstrap._cbo
        fineXP: boolean;
    }) {
        if (arg0.skill === undefined || arg0.fineXP === undefined) {
            throw new Error('1357 ');
        }
        this.#field_1 = arg0.skill;
        this.#field_3 = arg0.fineXP;
    }

    // 858 obf: bootstrap.cbx._msq
    getXP(): number {
        return this.#field_2;
    }

    // 858 obf: bootstrap.cbx._msr
    getXPForWorld(arg0: unknown): number {
        if (arg0 === SkillMembership.FREE && this.#field_1.membersOnly() && this.#field_1.isCapped()) {
            let var1_2 = this.#field_1.getCappedXP();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 858 obf: bootstrap.cbx._mst
    setXP(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_3036) {
            this.#field_2 = field_3036;
        } else if (!this.#field_3 && this.#field_2 > field_3036 / 10) {
            this.#field_2 = field_3036 / 10;
        }

        this.#method_6355();
    }

    // 858 obf: bootstrap.cbx._msu
    getBaseLevelForWorld(arg0: unknown): number {
        if (arg0 === SkillMembership.FREE && this.#field_1.membersOnly() && this.#field_1.isCapped()) {
            const var1_2 = this.#field_1.getCappedLevel();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 858 obf: bootstrap.cbx._msw
    getCurrentLevel(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.cbx._msx
    setCurrentLevel(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 858 obf: bootstrap.cbx._msy
    getXPLevel(): number {
        return this.#field_4;
    }

    #method_6355(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.getLevelFromFineXP(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_644(this.#field_2);
        }
    }
}
