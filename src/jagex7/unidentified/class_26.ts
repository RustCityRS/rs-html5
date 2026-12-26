import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 822 obf: bootstrap.bht.a
// 822 obf: bootstrap.bht
export class class_26 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 822 obf: bootstrap.bht.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._gkl
        field_971: number;
        // 822 obf: bootstrap._bpl
        materialRgba: number;
        // 822 obf: bootstrap._ccq
        field_972?: number;
    }) {
        if (arg0.field_971 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1205 ');
        }
        let var6 = -1;

        const var7 = arg0.field_971;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_972 !== undefined) {
            var6 = arg0.field_972;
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

    // 822 obf: bootstrap.bht._cch
    method_904(): number[][] {
        return this.#field_1;
    }

    // 822 obf: bootstrap.bht._ccj
    method_905(): number[] {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bht._ccl
    method_906(): number[][] {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bht._ccm
    method_915(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 822 obf: bootstrap.bht._bcs
    getRGBA(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bht._cco
    method_907(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bht._bcm
    method_592(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bht._ccr
    method_916(): ModelRaw_ {
        return ModelRaw_({
            field_967: this
        });
    }
}
