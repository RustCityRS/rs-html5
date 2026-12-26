import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 780 obf: bootstrap.bua.a
// 780 obf: bootstrap.bua
export class class_83 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 780 obf: bootstrap.bua.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gdp
        field_1182: number;
        // 780 obf: bootstrap._bpj
        materialRgba: number;
        // 780 obf: bootstrap._ccy
        field_1034?: number;
    }) {
        if (arg0.field_1182 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1082 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1182;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_1034 !== undefined) {
            var6 = arg0.field_1034;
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

    // 780 obf: bootstrap.bua._ccm
    method_861(): number[][] {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bua._cco
    method_862(): number[] {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bua._ccq
    method_863(): number[][] {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bua._ccs
    method_1017(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 780 obf: bootstrap.bua._bcn
    getRGBA(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bua._ccu
    method_864(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.bua._bcj
    method_870(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bua._ccz
    method_887(): ModelRaw_ {
        return ModelRaw_({
            field_1032: this
        });
    }
}
