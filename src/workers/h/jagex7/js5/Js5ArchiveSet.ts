import type { Js5ArchiveSettings } from './Js5ArchiveSettings';

// 855 obf: h.eyy.a
// 855 obf: h.eyy
export class Js5ArchiveSet {
    #field_1 = -1;
    readonly #field_2: (Js5ArchiveSettings | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => void)[];
    #field_5: number | undefined;

    // 855 obf: h.eyy.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 855 obf: h.eyy._lhx
    method_6520(): number {
        return this.#field_1;
    }

    // 855 obf: h.eyy._lhz
    method_6521(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 855 obf: h.eyy._lib
    method_6522(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 855 obf: h.eyy._csy
    method_6523(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_6522();
    }

    // 855 obf: h.eyy._csw
    method_6524(): unknown {
        return this.#field_3;
    }

    // 855 obf: h.eyy.add
    add(arg0?: Js5ArchiveSettings): Js5ArchiveSettings {
        if (arg0 === undefined) {
            throw new Error('2606 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('2607 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 855 obf: h.eyy.getByID
    getByID(arg0: number): Js5ArchiveSettings | undefined {
        return this.#field_2[arg0];
    }

    // 855 obf: h.eyy._bup
    getFirst(): Js5ArchiveSettings | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 855 obf: h.eyy._bur
    getNext(): Js5ArchiveSettings | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('2608 ');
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
