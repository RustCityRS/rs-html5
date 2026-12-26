import type { class_26 } from '../../../unidentified/class_26';
import { SkillMembership } from './SkillMembership';

// 854 obf: bootstrap.vh.a
const field_6011 = 2e9;

// 854 obf: bootstrap.vh
export class PlayerStat {
    readonly #field_1: class_26;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 854 obf: bootstrap.vh.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._caq
        field_3344: class_26;
        // 854 obf: bootstrap._car
        field_3345: boolean;
    }) {
        if (arg0.field_3344 === undefined || arg0.field_3345 === undefined) {
            throw new Error('1493 ');
        }
        this.#field_1 = arg0.field_3344;
        this.#field_3 = arg0.field_3345;
    }

    // 854 obf: bootstrap.vh._msk
    method_2796(): number {
        return this.#field_2;
    }

    // 854 obf: bootstrap.vh._msm
    method_2797(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3342 && this.#field_1.method_2803() && this.#field_1.method_2804()) {
            let var1_2 = this.#field_1.method_2805();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 854 obf: bootstrap.vh._msn
    method_2798(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_6011) {
            this.#field_2 = field_6011;
        } else if (!this.#field_3 && this.#field_2 > field_6011 / 10) {
            this.#field_2 = field_6011 / 10;
        }

        this.#method_7877();
    }

    // 854 obf: bootstrap.vh._msp
    method_2799(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3342 && this.#field_1.method_2803() && this.#field_1.method_2804()) {
            const var1_2 = this.#field_1.method_2806();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 854 obf: bootstrap.vh._msr
    method_2800(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.vh._mst
    method_2801(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 854 obf: bootstrap.vh._msv
    method_2802(): number {
        return this.#field_4;
    }

    #method_7877(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_2807(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_2808(this.#field_2);
        }
    }
}
