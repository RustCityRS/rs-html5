import type { PlayerStat } from './PlayerStat';
import type { ServerDetails } from '../network/ServerDetails';
import { SkillMembership } from './SkillMembership';

// 858 obf: bootstrap.bbo
export class PlayerStats {
    readonly #field_1: {
        // 858 obf: bootstrap._clu
        method_2186: () => ServerDetails;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 858 obf: bootstrap.bbo.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._hf
        field_1686: { method_2186: () => ServerDetails };
        // 858 obf: bootstrap._cbr
        skillCount: number;
    }) {
        if (arg0.field_1686 === undefined || arg0.skillCount === undefined) {
            throw new Error('1189 ');
        }
        this.#field_1 = arg0.field_1686;
        this.#field_2 = new Array<PlayerStat>(arg0.skillCount);
    }

    // 858 obf: bootstrap.bbo._jum
    getPlayerStatList(): PlayerStat[] {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bbo._jun
    getRunEnergy(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bbo._juo
    setRunEnergy(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 858 obf: bootstrap.bbo._juq
    getRunWeight(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bbo._jus
    setRunWeight(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.bbo._juu
    getStatVisibleXP(arg0: number): number {
        return this.#field_2[arg0].getXPForWorld(
            this.#field_1.method_2186().isMapMembers() ? SkillMembership.MEMBERS : SkillMembership.FREE
        );
    }

    // 858 obf: bootstrap.bbo._juv
    getStatLevel(arg0: number): number {
        return this.#field_2[arg0].getCurrentLevel();
    }

    // 858 obf: bootstrap.bbo._jux
    getStatBaseLevel(arg0: number): number {
        return this.#field_2[arg0].getBaseLevelForWorld(
            this.#field_1.method_2186().isMapMembers() ? SkillMembership.MEMBERS : SkillMembership.FREE
        );
    }

    // 858 obf: bootstrap.bbo._juz
    getActualStatXP(arg0: number): number {
        return this.#field_2[arg0].getXP();
    }

    // 858 obf: bootstrap.bbo._jvb
    getActualStatBaseLevel(arg0: number): number {
        return this.#field_2[arg0].getXPLevel();
    }
}
