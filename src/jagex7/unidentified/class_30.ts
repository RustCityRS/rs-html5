import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_71 } from './class_71';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 855 obf: bootstrap.bnq
export class class_30 {
    readonly #field_1: {
        // 855 obf: bootstrap._ckj
        method_2481: () => class_71;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 855 obf: bootstrap.bnq.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._hn
        field_3189: { method_2481: () => class_71 };
        // 855 obf: bootstrap._cai
        field_3614: number;
    }) {
        if (arg0.field_3189 === undefined || arg0.field_3614 === undefined) {
            throw new Error('1116 ');
        }
        this.#field_1 = arg0.field_3189;
        this.#field_2 = new Array<PlayerStat>(arg0.field_3614);
    }

    // 855 obf: bootstrap.bnq._jud
    method_3547(): PlayerStat[] {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bnq._jue
    method_2486(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bnq._jug
    method_3548(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 855 obf: bootstrap.bnq._juh
    method_2487(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bnq._jui
    method_3549(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 855 obf: bootstrap.bnq._juj
    method_3550(arg0: number): number {
        return this.#field_2[arg0].method_3521(
            this.#field_1.method_2481().method_2483() ? SkillMembership.field_3605 : SkillMembership.field_3604
        );
    }

    // 855 obf: bootstrap.bnq._jul
    method_3551(arg0: number): number {
        return this.#field_2[arg0].method_3524();
    }

    // 855 obf: bootstrap.bnq._jun
    method_3552(arg0: number): number {
        return this.#field_2[arg0].method_3523(
            this.#field_1.method_2481().method_2483() ? SkillMembership.field_3605 : SkillMembership.field_3604
        );
    }

    // 855 obf: bootstrap.bnq._jup
    method_3553(arg0: number): number {
        return this.#field_2[arg0].method_3520();
    }

    // 855 obf: bootstrap.bnq._jur
    method_3554(arg0: number): number {
        return this.#field_2[arg0].method_3526();
    }
}
