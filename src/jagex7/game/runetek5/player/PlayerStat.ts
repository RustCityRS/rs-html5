import type { class_76 } from '../../../unidentified/class_76';
import { SkillMembership } from './SkillMembership';

// 822 obf: bootstrap.bxt.a
const field_5815 = 2e9;

// 822 obf: bootstrap.bxt
export class PlayerStat {
    readonly #field_1: class_76;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 822 obf: bootstrap.bxt.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cap
        field_2796: class_76;
        // 822 obf: bootstrap._caq
        field_2797: boolean;
    }) {
        if (arg0.field_2796 === undefined || arg0.field_2797 === undefined) {
            throw new Error('1229 ');
        }
        this.#field_1 = arg0.field_2796;
        this.#field_3 = arg0.field_2797;
    }

    // 822 obf: bootstrap.bxt._mnn
    method_2282(): number {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bxt._mnp
    method_2283(arg0: unknown): number {
        if (arg0 === SkillMembership.field_2794 && this.#field_1.method_2289() && this.#field_1.method_2290()) {
            let var1_2 = this.#field_1.method_2291();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 822 obf: bootstrap.bxt._mnq
    method_2284(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_5815) {
            this.#field_2 = field_5815;
        } else if (!this.#field_3 && this.#field_2 > field_5815 / 10) {
            this.#field_2 = field_5815 / 10;
        }

        this.#method_7859();
    }

    // 822 obf: bootstrap.bxt._mns
    method_2285(arg0: unknown): number {
        if (arg0 === SkillMembership.field_2794 && this.#field_1.method_2289() && this.#field_1.method_2290()) {
            const var1_2 = this.#field_1.method_2292();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 822 obf: bootstrap.bxt._mnu
    method_2286(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bxt._mnv
    method_2287(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 822 obf: bootstrap.bxt._mnx
    method_2288(): number {
        return this.#field_4;
    }

    #method_7859(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_2293(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_2294(this.#field_2);
        }
    }
}
