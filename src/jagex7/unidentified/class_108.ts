import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_34 } from './class_34';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 854 obf: bootstrap.sv
export class class_108 {
    readonly #field_1: {
        // 854 obf: bootstrap._ckz
        method_2336: () => class_34;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 854 obf: bootstrap.sv.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hq
        field_2833: { method_2336: () => class_34 };
        // 854 obf: bootstrap._caw
        field_3415: number;
    }) {
        if (arg0.field_2833 === undefined || arg0.field_3415 === undefined) {
            throw new Error('1325 ');
        }
        this.#field_1 = arg0.field_2833;
        this.#field_2 = new Array<PlayerStat>(arg0.field_3415);
    }

    // 854 obf: bootstrap.sv._jtv
    method_2954(): PlayerStat[] {
        return this.#field_2;
    }

    // 854 obf: bootstrap.sv._jtx
    method_2955(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.sv._jty
    method_2956(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 854 obf: bootstrap.sv._jtz
    method_2957(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.sv._jua
    method_2958(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.sv._juc
    method_2959(arg0: number): number {
        return this.#field_2[arg0].method_2797(
            this.#field_1.method_2336().method_2953() ? SkillMembership.field_3343 : SkillMembership.field_3342
        );
    }

    // 854 obf: bootstrap.sv._jue
    method_2960(arg0: number): number {
        return this.#field_2[arg0].method_2800();
    }

    // 854 obf: bootstrap.sv._juf
    method_2961(arg0: number): number {
        return this.#field_2[arg0].method_2799(
            this.#field_1.method_2336().method_2953() ? SkillMembership.field_3343 : SkillMembership.field_3342
        );
    }

    // 854 obf: bootstrap.sv._juh
    method_2962(arg0: number): number {
        return this.#field_2[arg0].method_2796();
    }

    // 854 obf: bootstrap.sv._jui
    method_2963(arg0: number): number {
        return this.#field_2[arg0].method_2802();
    }
}
