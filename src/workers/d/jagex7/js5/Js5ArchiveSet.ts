import type { Js5ArchiveSettings } from './Js5ArchiveSettings';

// 831 obf: d.dwk.a
// 831 obf: d.dwk
export class Js5ArchiveSet {
    #field_1 = -1;
    readonly #field_2: (Js5ArchiveSettings | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => void)[];
    #field_5: number | undefined;

    // 831 obf: d.dwk.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 831 obf: d.dwk._lhx
    method_5555(): number {
        return this.#field_1;
    }

    // 831 obf: d.dwk._lhz
    method_5556(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 831 obf: d.dwk._lib
    method_5557(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 831 obf: d.dwk._csy
    method_5558(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_5557();
    }

    // 831 obf: d.dwk._csw
    method_5559(): unknown {
        return this.#field_3;
    }

    // 831 obf: d.dwk.add
    add(arg0?: Js5ArchiveSettings): Js5ArchiveSettings {
        if (arg0 === undefined) {
            throw new Error('1882 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1883 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 831 obf: d.dwk.getByID
    getByID(arg0: number): Js5ArchiveSettings | undefined {
        return this.#field_2[arg0];
    }

    // 831 obf: d.dwk._bup
    getFirst(): Js5ArchiveSettings | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 831 obf: d.dwk._bur
    getNext(): Js5ArchiveSettings | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1884 ');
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
