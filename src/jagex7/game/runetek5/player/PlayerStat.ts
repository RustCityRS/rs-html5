import type { class_97 } from '../../../unidentified/class_97';
import { SkillMembership } from './SkillMembership';

// 831 obf: bootstrap.ca.a
const field_6271 = 2e9;

// 831 obf: bootstrap.ca
export class PlayerStat {
    readonly #field_1: class_97;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 831 obf: bootstrap.ca.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cbn
        field_3682: class_97;
        // 831 obf: bootstrap._cbp
        field_3683: boolean;
    }) {
        if (arg0.field_3682 === undefined || arg0.field_3683 === undefined) {
            throw new Error('492 ');
        }
        this.#field_1 = arg0.field_3682;
        this.#field_3 = arg0.field_3683;
    }

    // 831 obf: bootstrap.ca._mty
    method_2717(): number {
        return this.#field_2;
    }

    // 831 obf: bootstrap.ca._mtz
    method_2714(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3172 && this.#field_1.method_3286() && this.#field_1.method_3287()) {
            let var1_2 = this.#field_1.method_3288();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 831 obf: bootstrap.ca._mub
    method_3284(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_6271) {
            this.#field_2 = field_6271;
        } else if (!this.#field_3 && this.#field_2 > field_6271 / 10) {
            this.#field_2 = field_6271 / 10;
        }

        this.#method_7920();
    }

    // 831 obf: bootstrap.ca._muc
    method_2716(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3172 && this.#field_1.method_3286() && this.#field_1.method_3287()) {
            const var1_2 = this.#field_1.method_3289();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 831 obf: bootstrap.ca._mue
    method_2715(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.ca._muf
    method_3285(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 831 obf: bootstrap.ca._mug
    method_2718(): number {
        return this.#field_4;
    }

    #method_7920(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_3290(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_3291(this.#field_2);
        }
    }
}
