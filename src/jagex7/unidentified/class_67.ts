import type { class_136 } from './class_136';

// 783 obf: bootstrap.bst.a
// 783 obf: bootstrap.bst
export class class_67 {
    #field_1 = -1;
    readonly #field_2: (class_136 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 783 obf: bootstrap.bst.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 783 obf: bootstrap.bst._srn
    method_552(): number {
        return this.#field_1;
    }

    // 783 obf: bootstrap.bst._srp
    method_796(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 783 obf: bootstrap.bst._kxz
    method_555(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 783 obf: bootstrap.bst._mpn
    method_405(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_555();
    }

    // 783 obf: bootstrap.bst._mpm
    method_404(): unknown {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bst.add
    add(arg0?: class_136): class_136 {
        if (arg0 === undefined) {
            throw new Error('1632 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1633 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 783 obf: bootstrap.bst.getByID
    getByID(arg0: number): class_136 | undefined {
        return this.#field_2[arg0];
    }

    // 783 obf: bootstrap.bst._blf
    method_386(): class_136 | undefined {
        this.#field_5 = -1;
        return this.method_387();
    }

    // 783 obf: bootstrap.bst._blh
    method_387(): class_136 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1634 ');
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
