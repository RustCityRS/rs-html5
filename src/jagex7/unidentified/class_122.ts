import type { PlayerStat } from '../game/runetek5/player/PlayerStat';
import type { class_94 } from './class_94';
import { SkillMembership } from '../game/runetek5/player/SkillMembership';

// 822 obf: bootstrap.mn
export class class_122 {
    readonly #field_1: {
        // 822 obf: bootstrap._cko
        method_2314: () => class_94;
    };
    readonly #field_2: PlayerStat[];
    #field_3 = 0;
    #field_4 = 0;

    // 822 obf: bootstrap.mn.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._hn
        field_1611: { method_2314: () => class_94 };
        // 822 obf: bootstrap._cas
        field_2839: number;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_2839 === undefined) {
            throw new Error('1061 ');
        }
        this.#field_1 = arg0.field_1611;
        this.#field_2 = new Array<PlayerStat>(arg0.field_2839);
    }

    // 822 obf: bootstrap.mn._jql
    method_2316(): PlayerStat[] {
        return this.#field_2;
    }

    // 822 obf: bootstrap.mn._jqn
    method_2317(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.mn._jqp
    method_2318(arg0: number): void {
        this.#field_3 = arg0;
    }

    // 822 obf: bootstrap.mn._jqr
    method_2319(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.mn._jqs
    method_2320(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 822 obf: bootstrap.mn._jqu
    method_2321(arg0: number): number {
        return this.#field_2[arg0].method_2283(
            this.#field_1.method_2314().method_2315() ? SkillMembership.field_2795 : SkillMembership.field_2794
        );
    }

    // 822 obf: bootstrap.mn._jqw
    method_2322(arg0: number): number {
        return this.#field_2[arg0].method_2286();
    }

    // 822 obf: bootstrap.mn._jqx
    method_2323(arg0: number): number {
        return this.#field_2[arg0].method_2285(
            this.#field_1.method_2314().method_2315() ? SkillMembership.field_2795 : SkillMembership.field_2794
        );
    }

    // 822 obf: bootstrap.mn._jqy
    method_2324(arg0: number): number {
        return this.#field_2[arg0].method_2282();
    }

    // 822 obf: bootstrap.mn._jra
    method_2325(arg0: number): number {
        return this.#field_2[arg0].method_2288();
    }
}
