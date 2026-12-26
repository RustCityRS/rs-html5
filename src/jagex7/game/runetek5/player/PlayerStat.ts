import type { class_99 } from '../../../unidentified/class_99';
import { SkillMembership } from './SkillMembership';

// 783 obf: bootstrap.beg.a
const field_5628 = 2e9;

// 783 obf: bootstrap.beg
export class PlayerStat {
    readonly #field_1: class_99;
    #field_2 = 0;
    readonly #field_3: boolean;
    #field_4 = 1;
    #field_5 = 1;

    // 783 obf: bootstrap.beg.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._cac
        field_3055: class_99;
        // 783 obf: bootstrap._cae
        field_3056: boolean;
    }) {
        if (arg0.field_3055 === undefined || arg0.field_3056 === undefined) {
            throw new Error('1386 ');
        }
        this.#field_1 = arg0.field_3055;
        this.#field_3 = arg0.field_3056;
    }

    // 783 obf: bootstrap.beg._mdk
    method_2610(): number {
        return this.#field_2;
    }

    // 783 obf: bootstrap.beg._mdm
    method_2611(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3053 && this.#field_1.method_2585() && this.#field_1.method_2592()) {
            let var1_2 = this.#field_1.method_2590();
            if (!this.#field_3) {
                var1_2 /= 10;
            }
            if (this.#field_2 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_2;
    }

    // 783 obf: bootstrap.beg._mdo
    method_1926(arg0: number): void {
        this.#field_2 = arg0;
        if (this.#field_2 < 0) {
            this.#field_2 = 0;
        } else if (this.#field_3 && this.#field_2 > field_5628) {
            this.#field_2 = field_5628;
        } else if (!this.#field_3 && this.#field_2 > field_5628 / 10) {
            this.#field_2 = field_5628 / 10;
        }

        this.#method_7610();
    }

    // 783 obf: bootstrap.beg._mdp
    method_2612(arg0: unknown): number {
        if (arg0 === SkillMembership.field_3053 && this.#field_1.method_2585() && this.#field_1.method_2592()) {
            const var1_2 = this.#field_1.method_2591();
            if (this.#field_4 > var1_2) {
                return var1_2;
            }
        }
        return this.#field_4;
    }

    // 783 obf: bootstrap.beg._mdq
    method_2613(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.beg._mdr
    method_1927(arg0: number): void {
        this.#field_5 = arg0;
    }

    // 783 obf: bootstrap.beg._mds
    method_2614(): number {
        return this.#field_4;
    }

    #method_7610(): void {
        if (this.#field_3) {
            this.#field_4 = this.#field_1.method_2589(this.#field_2);
        } else {
            this.#field_4 = this.#field_1.method_2588(this.#field_2);
        }
    }
}
