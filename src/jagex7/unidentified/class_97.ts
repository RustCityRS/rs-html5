import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_2 } from './class_2';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 780 obf: bootstrap.bwx
export class class_97 {
    readonly #field_1: {
        // 780 obf: bootstrap._cju
        method_3169: () => class_2;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 780 obf: bootstrap.bwx.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._hd
        field_1457: { method_3169: () => class_2 };
        // 780 obf: bootstrap._cap
        field_4074: number;
    }) {
        if (arg0.field_1457 === undefined || arg0.field_4074 === undefined) {
            throw new Error('939 ');
        }
        this.#field_1 = arg0.field_1457;
        this.#field_2 = new Array<PlayerStat>(arg0.field_4074);
    }

    // 780 obf: bootstrap.bwx._jjx
    method_3407(): PlayerStat[] {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bwx._jjz
    method_3779(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bwx._jka
    method_3447(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 780 obf: bootstrap.bwx._jkc
    method_3780(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bwx._jkd
    method_3448(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 780 obf: bootstrap.bwx._jkf
    method_3362(arg0: number): number {
        return this.#field_2[arg0].method_3805(
            this.#field_1.method_3169().method_3316() ? SkillMembership.field_4005 : SkillMembership.field_4004
        );
    }

    // 780 obf: bootstrap.bwx._jkg
    method_3363(arg0: number): number {
        return this.#field_2[arg0].method_3806();
    }

    // 780 obf: bootstrap.bwx._jki
    method_2097(arg0: number): number {
        return this.#field_2[arg0].method_3807(
            this.#field_1.method_3169().method_3316() ? SkillMembership.field_4005 : SkillMembership.field_4004
        );
    }

    // 780 obf: bootstrap.bwx._jkj
    method_3364(arg0: number): number {
        return this.#field_2[arg0].method_3808();
    }

    // 780 obf: bootstrap.bwx._jkk
    method_3365(arg0: number): number {
        return this.#field_2[arg0].method_3809();
    }
}
