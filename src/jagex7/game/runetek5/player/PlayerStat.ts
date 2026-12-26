import type { class_92 } from '../../../unidentified/class_92';
import { SkillMembership } from './SkillMembership';

// 855 obf: bootstrap.vm.a
const field_6229 = 2e9;

// 855 obf: bootstrap.vm
export class PlayerStat {
    readonly #field_1: class_92;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 855 obf: bootstrap.vm.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cad
        field_3606: class_92;
        // 855 obf: bootstrap._caf
        field_3607: boolean;
    }) {
        if (arg0.field_3606 === undefined || arg0.field_3607 === undefined) {
            throw new Error('1284 ');
        }
        this.#field_1 = arg0.field_3606;
        this.#field_3 = arg0.field_3607;
    }

    // 855 obf: bootstrap.vm._msl
    method_3520(): number {
        return this.#field_2;
    }

    // 855 obf: bootstrap.vm._msm
    method_3521(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3604 && this.#field_1.method_2795() && this.#field_1.method_2802()) {
            let var1_2 = this.#field_1.method_2800();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 855 obf: bootstrap.vm._mso
    method_3522(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_6229) {
            this.#field_2 = field_6229;
        } else if (!this.#field_3 && this.#field_2 > field_6229 / 10) {
            this.#field_2 = field_6229 / 10;
        }

        this.#method_7935();
    }

    // 855 obf: bootstrap.vm._msq
    method_3523(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3604 && this.#field_1.method_2795() && this.#field_1.method_2802()) {
            const var1_2 = this.#field_1.method_2801();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 855 obf: bootstrap.vm._msr
    method_3524(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.vm._mss
    method_3525(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 855 obf: bootstrap.vm._msu
    method_3526(): number {
        return this.#field_4;
    }

    #method_7935(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_2799(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_2798(this.#field_2);
        }
    }
}
