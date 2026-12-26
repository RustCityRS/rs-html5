import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_84 } from './class_84';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 783 obf: bootstrap.beb
export class class_10 {
    readonly #field_1: {
        // 783 obf: bootstrap._cji
        method_2649: () => class_84;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 783 obf: bootstrap.beb.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._hk
        field_2814: { method_2649: () => class_84 };
        // 783 obf: bootstrap._cah
        field_3071: number;
    }) {
        if (arg0.field_2814 === undefined || arg0.field_3071 === undefined) {
            throw new Error('1215 ');
        }
        this.#field_1 = arg0.field_2814;
        this.#field_2 = new Array<PlayerStat>(arg0.field_3071);
    }

    // 783 obf: bootstrap.beb._jjm
    method_1922(): PlayerStat[] {
        return this.#field_2;
    }

    // 783 obf: bootstrap.beb._jjo
    method_2651(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.beb._jjq
    method_2652(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 783 obf: bootstrap.beb._jjr
    method_2653(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.beb._jjt
    method_2654(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 783 obf: bootstrap.beb._jju
    method_2655(arg0: number): number {
        return this.#field_2[arg0].method_2611(
            this.#field_1.method_2649().method_2650() ? SkillMembership.field_3054 : SkillMembership.field_3053
        );
    }

    // 783 obf: bootstrap.beb._jjw
    method_2656(arg0: number): number {
        return this.#field_2[arg0].method_2613();
    }

    // 783 obf: bootstrap.beb._jjx
    method_2657(arg0: number): number {
        return this.#field_2[arg0].method_2612(
            this.#field_1.method_2649().method_2650() ? SkillMembership.field_3054 : SkillMembership.field_3053
        );
    }

    // 783 obf: bootstrap.beb._jjz
    method_2658(arg0: number): number {
        return this.#field_2[arg0].method_2610();
    }

    // 783 obf: bootstrap.beb._jka
    method_2659(arg0: number): number {
        return this.#field_2[arg0].method_2614();
    }
}
