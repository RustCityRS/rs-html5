import type { class_60 } from '../../../unidentified/class_60';
import { SkillMembership } from './SkillMembership';

// 780 obf: bootstrap.hp.a
const field_6554 = 2e9;

// 780 obf: bootstrap.hp
export class PlayerStat {
    readonly #field_1: class_60;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 780 obf: bootstrap.hp.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._cak
        field_4076: class_60;
        // 780 obf: bootstrap._cam
        field_4077: boolean;
    }) {
        if (arg0.field_4076 === undefined || arg0.field_4077 === undefined) {
            throw new Error('1109 ');
        }
        this.#field_1 = arg0.field_4076;
        this.#field_3 = arg0.field_4077;
    }

    // 780 obf: bootstrap.hp._med
    method_3808(): number {
        return this.#field_2;
    }

    // 780 obf: bootstrap.hp._mef
    method_3805(arg0: unknown): number {
        if (arg0 === SkillMembership.field_4004 && this.#field_1.method_3461() && this.#field_1.method_3468()) {
            let var1_2 = this.#field_1.method_3466();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 780 obf: bootstrap.hp._meh
    method_3410(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_6554) {
            this.#field_2 = field_6554;
        } else if (!this.#field_3 && this.#field_2 > field_6554 / 10) {
            this.#field_2 = field_6554 / 10;
        }

        this.#method_7732();
    }

    // 780 obf: bootstrap.hp._mej
    method_3807(arg0: unknown): number {
        if (arg0 === SkillMembership.field_4004 && this.#field_1.method_3461() && this.#field_1.method_3468()) {
            const var1_2 = this.#field_1.method_3467();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 780 obf: bootstrap.hp._mel
    method_3806(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.hp._meo
    method_3411(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 780 obf: bootstrap.hp._mep
    method_3809(): number {
        return this.#field_4;
    }

    #method_7732(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_3465(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_3464(this.#field_2);
        }
    }
}
