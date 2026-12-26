import type { class_71 } from '../../../unidentified/class_71';
import { SkillMembership } from './SkillMembership';

// 789 obf: bootstrap.xg.a
const field_5828 = 2e9;

// 789 obf: bootstrap.xg
export class PlayerStat {
    readonly #field_1: class_71;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 789 obf: bootstrap.xg.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._cas
        field_3187: class_71;
        // 789 obf: bootstrap._cau
        field_3188: boolean;
    }) {
        if (arg0.field_3187 === undefined || arg0.field_3188 === undefined) {
            throw new Error('924 ');
        }
        this.#field_1 = arg0.field_3187;
        this.#field_3 = arg0.field_3188;
    }

    // 789 obf: bootstrap.xg._mih
    method_2760(): number {
        return this.#field_2;
    }

    // 789 obf: bootstrap.xg._mii
    method_2757(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3177 && this.#field_1.method_2770() && this.#field_1.method_2777()) {
            let var1_2 = this.#field_1.method_2775();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 789 obf: bootstrap.xg._mik
    method_2778(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_5828) {
            this.#field_2 = field_5828;
        } else if (!this.#field_3 && this.#field_2 > field_5828 / 10) {
            this.#field_2 = field_5828 / 10;
        }

        this.#method_7732();
    }

    // 789 obf: bootstrap.xg._mim
    method_2759(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3177 && this.#field_1.method_2770() && this.#field_1.method_2777()) {
            const var1_2 = this.#field_1.method_2776();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 789 obf: bootstrap.xg._mip
    method_2758(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.xg._mir
    method_2779(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 789 obf: bootstrap.xg._mit
    method_2761(): number {
        return this.#field_4;
    }

    #method_7732(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_2774(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_2773(this.#field_2);
        }
    }
}
