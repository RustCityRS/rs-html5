import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_106 } from './class_106';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 831 obf: bootstrap.zl
export class class_137 {
    readonly #field_1: {
        // 831 obf: bootstrap._clh
        method_2711: () => class_106;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 831 obf: bootstrap.zl.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._hn
        field_2118: { method_2711: () => class_106 };
        // 831 obf: bootstrap._cbs
        field_3174: number;
    }) {
        if (arg0.field_2118 === undefined || arg0.field_3174 === undefined) {
            throw new Error('324 ');
        }
        this.#field_1 = arg0.field_2118;
        this.#field_2 = new Array<PlayerStat>(arg0.field_3174);
    }

    // 831 obf: bootstrap.zl._jwi
    method_2713(): PlayerStat[] {
        return this.#field_2;
    }

    // 831 obf: bootstrap.zl._jwk
    method_2719(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.zl._jwm
    method_2720(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 831 obf: bootstrap.zl._jwn
    method_2721(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.zl._jwo
    method_2722(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 831 obf: bootstrap.zl._jwp
    method_2723(arg0: number): number {
        return this.#field_2[arg0].method_2714(
            this.#field_1.method_2711().method_2712() ? SkillMembership.field_3173 : SkillMembership.field_3172
        );
    }

    // 831 obf: bootstrap.zl._jwq
    method_2724(arg0: number): number {
        return this.#field_2[arg0].method_2715();
    }

    // 831 obf: bootstrap.zl._jws
    method_2725(arg0: number): number {
        return this.#field_2[arg0].method_2716(
            this.#field_1.method_2711().method_2712() ? SkillMembership.field_3173 : SkillMembership.field_3172
        );
    }

    // 831 obf: bootstrap.zl._jwu
    method_2726(arg0: number): number {
        return this.#field_2[arg0].method_2717();
    }

    // 831 obf: bootstrap.zl._jww
    method_2727(arg0: number): number {
        return this.#field_2[arg0].method_2718();
    }
}
