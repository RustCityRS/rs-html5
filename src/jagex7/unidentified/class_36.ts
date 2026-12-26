import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 855 obf: bootstrap.bq.a
// 855 obf: bootstrap.bq
export class class_36 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 855 obf: bootstrap.bq.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._gji
        field_1887: number;
        // 855 obf: bootstrap._bpn
        materialRgba: number;
        // 855 obf: bootstrap._ccq
        field_854?: number;
    }) {
        if (arg0.field_1887 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1260 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1887;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_854 !== undefined) {
            var6 = arg0.field_854;
        }
        this.#field_1 = new Array<number[]>(var7 * var7);
        this.#field_2 = new Array<number>(var7 * var7);
        for (let var8 = 0; var8 < var7; var8++) {
            const var9 = Math.sin((var8 * Math.PI) / (var7 - 1));
            const var10 = Math.cos((var8 * Math.PI) / (var7 - 1));
            for (let var11 = 0; var11 < var7; var11++) {
                const var12 = Math.cos((var11 * Math.PI * 2) / (var7 - 1));
                const var13 = Math.sin((var11 * Math.PI * 2) / (var7 - 1));
                this.#field_1[var8 * var7 + var11] = [var9 * var12, var10, var9 * var13];
                this.#field_2[var8 * var7 + var11] = var6;
            }
        }
        this.#field_3 = new Array<number[]>(var7 * (var7 - 1) * 2);
        for (let var14 = 0; var14 < var7 - 1; var14++) {
            for (let var15 = 0; var15 < var7; var15++) {
                let var16 = var15 + 1 + var7 * var14;
                if (var16 > (var14 + 1) * var7 - 1) {
                    var16 = var14 * var7;
                }
                this.#field_3[var15 * 2 + 0 + var7 * 2 * var14] = [var15 + (var14 + 1) * var7, var15 + var14 * var7, var16];
                let var17 = var15 + (var14 + 1) * var7 + 1;
                if (var17 > var7 * 2 - 1 + var14 * var7) {
                    var17 -= var7;
                }
                this.#field_3[var15 * 2 + 1 + var7 * 2 * var14] = [var16, var17, var15 + (var14 + 1) * var7];
            }
        }
    }

    // 855 obf: bootstrap.bq._cch
    method_726(): number[][] {
        return this.#field_1;
    }

    // 855 obf: bootstrap.bq._ccj
    method_727(): number[] {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bq._cck
    method_728(): number[][] {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bq._ccl
    method_1025(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 855 obf: bootstrap.bq._bch
    getRGBA(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bq._ccn
    method_729(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.bq._bcc
    method_735(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bq._ccs
    method_751(): ModelRaw_ {
        return ModelRaw_({
            field_853: this
        });
    }
}
