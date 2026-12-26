import type { Js5ArchiveSettings } from './Js5ArchiveSettings';

// 858 obf: bootstrap.bwz.a
// 858 obf: bootstrap.bwz
export class Js5ArchiveSet {
    #field_1 = -1;
    readonly #field_2: (Js5ArchiveSettings | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 858 obf: bootstrap.bwz.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 858 obf: bootstrap.bwz._ual
    method_382(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bwz._uan
    method_383(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 858 obf: bootstrap.bwz._lle
    method_384(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 858 obf: bootstrap.bwz._njl
    method_378(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_384();
    }

    // 858 obf: bootstrap.bwz._njj
    method_377(): unknown {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bwz.add
    add(arg0?: Js5ArchiveSettings): Js5ArchiveSettings {
        if (arg0 === undefined) {
            throw new Error('1618 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1619 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 858 obf: bootstrap.bwz.getByID
    getByID(arg0: number): Js5ArchiveSettings | undefined {
        return this.#field_2[arg0];
    }

    // 858 obf: bootstrap.bwz._bmi
    getFirst(): Js5ArchiveSettings | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 858 obf: bootstrap.bwz._bmk
    getNext(): Js5ArchiveSettings | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1620 ');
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
