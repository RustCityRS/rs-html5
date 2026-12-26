import type { Js5ArchiveSettings } from './Js5ArchiveSettings';

// 783 obf: g.eyy.a
// 783 obf: g.eyy
export class Js5ArchiveSet {
    #field_1 = -1;
    readonly #field_2: (Js5ArchiveSettings | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => void)[];
    #field_5: number | undefined;

    // 783 obf: g.eyy.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 783 obf: g.eyy._lhx
    method_6292(): number {
        return this.#field_1;
    }

    // 783 obf: g.eyy._lhz
    method_6293(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 783 obf: g.eyy._lib
    method_6294(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 783 obf: g.eyy._csy
    method_6295(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_6294();
    }

    // 783 obf: g.eyy._csw
    method_6296(): unknown {
        return this.#field_3;
    }

    // 783 obf: g.eyy.add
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

    // 783 obf: g.eyy.getByID
    getByID(arg0: number): Js5ArchiveSettings | undefined {
        return this.#field_2[arg0];
    }

    // 783 obf: g.eyy._bup
    getFirst(): Js5ArchiveSettings | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 783 obf: g.eyy._bur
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
