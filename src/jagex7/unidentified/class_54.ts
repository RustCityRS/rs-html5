import type { class_45 } from './class_45';

// 854 obf: bootstrap.btg.a
// 854 obf: bootstrap.btg
export class class_54 {
    #field_1 = -1;
    readonly #field_2: (class_45 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 854 obf: bootstrap.btg.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 854 obf: bootstrap.btg._ubw
    method_545(): number {
        return this.#field_1;
    }

    // 854 obf: bootstrap.btg._ubx
    method_546(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 854 obf: bootstrap.btg._lli
    method_547(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 854 obf: bootstrap.btg._njy
    method_539(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_547();
    }

    // 854 obf: bootstrap.btg._njx
    method_538(): unknown {
        return this.#field_3;
    }

    // 854 obf: bootstrap.btg.add
    add(arg0?: class_45): class_45 {
        if (arg0 === undefined) {
            throw new Error('1754 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1755 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 854 obf: bootstrap.btg.getByID
    getByID(arg0: number): class_45 | undefined {
        return this.#field_2[arg0];
    }

    // 854 obf: bootstrap.btg._blp
    method_517(): class_45 | undefined {
        this.#field_5 = -1;
        return this.method_518();
    }

    // 854 obf: bootstrap.btg._blr
    method_518(): class_45 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1756 ');
        }
        for (let var1 = this.#field_5 + 1; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_5 = var1;
                return this.#field_2[var1];
            }
        }
        this.#field_5 = undefined;
        return undefined;
    }
}
