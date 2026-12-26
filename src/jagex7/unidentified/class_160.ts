import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_96 } from './class_96';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 789 obf: bootstrap.ri
export class class_160 {
    readonly #field_1: {
        // 789 obf: bootstrap._ckg
        method_2755: () => class_96;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 789 obf: bootstrap.ri.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hk
        field_1481: { method_2755: () => class_96 };
        // 789 obf: bootstrap._caw
        field_3179: number;
    }) {
        if (arg0.field_1481 === undefined || arg0.field_3179 === undefined) {
            throw new Error('753 ');
        }
        this.#field_1 = arg0.field_1481;
        this.#field_2 = new Array<PlayerStat>(arg0.field_3179);
    }

    // 789 obf: bootstrap.ri._jls
    method_2756(): PlayerStat[] {
        return this.#field_2;
    }

    // 789 obf: bootstrap.ri._jlu
    method_2762(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.ri._jlv
    method_2763(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 789 obf: bootstrap.ri._jlx
    method_2764(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.ri._jly
    method_2765(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 789 obf: bootstrap.ri._jlz
    method_2766(arg0: number): number {
        return this.#field_2[arg0].method_2757(
            this.#field_1.method_2755().method_2203() ? SkillMembership.field_3178 : SkillMembership.field_3177
        );
    }

    // 789 obf: bootstrap.ri._jma
    method_2767(arg0: number): number {
        return this.#field_2[arg0].method_2758();
    }

    // 789 obf: bootstrap.ri._jmb
    method_2399(arg0: number): number {
        return this.#field_2[arg0].method_2759(
            this.#field_1.method_2755().method_2203() ? SkillMembership.field_3178 : SkillMembership.field_3177
        );
    }

    // 789 obf: bootstrap.ri._jmc
    method_2768(arg0: number): number {
        return this.#field_2[arg0].method_2760();
    }

    // 789 obf: bootstrap.ri._jmd
    method_2769(arg0: number): number {
        return this.#field_2[arg0].method_2761();
    }
}
