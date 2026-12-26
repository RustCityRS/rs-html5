import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 780 obf: bootstrap.bdn.a
// 780 obf: bootstrap.bdn
export class CreateCylinder {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 780 obf: bootstrap.bdn.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gdp
        field_1182: number;
        // 780 obf: bootstrap._bpj
        materialRgba: number;
        // 780 obf: bootstrap._ccy
        field_1034?: number;
    }) {
        if (arg0.field_1182 === undefined || arg0.materialRgba === undefined) {
            throw new Error('835 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1182;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_1034 !== undefined) {
            var6 = arg0.field_1034;
        }
        const var8 = new Array<number>(var7);
        const var9 = new Array<number>(var7);
        this.#method_7454(var9, var8, var7);
        this.#field_1 = new Array<number[]>(var7 * 2);
        this.#field_2 = new Array<number>(var7 * 2);
        for (let var11 = 0; var11 < var7; var11++) {
            const var12 = var8[var11];
            const var13 = var9[var11];
            this.#field_1[var11] = [var12, +0.5, var13];
            this.#field_2[var11] = var6;
        }
        for (let var14 = 0; var14 < var7; var14++) {
            const var15 = var8[var14];
            const var16 = var9[var14];
            this.#field_1[var14 + var7] = [var15, -0.5, var16];
            this.#field_2[var14 + var7] = var6;
        }
        this.#field_3 = new Array<number[]>(var7 * 2);
        for (let var17 = 0; var17 < var7; var17++) {
            let var18 = var17 + 1;
            if (var18 > var7 - 1) {
                var18 = 0;
            }
            this.#field_3[var17 * 2 + 0] = [var17 + var7, var17, var18];
            let var19 = var17 + var7 + 1;
            if (var19 > var7 * 2 - 1) {
                var19 *= 0.5;
            }
            this.#field_3[var17 * 2 + 1] = [var18, var19, var17 + var7];
        }
    }

    // 780 obf: bootstrap.bdn._ccm
    method_861(): number[][] {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bdn._cco
    method_862(): number[] {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bdn._ccq
    method_863(): number[][] {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bdn._ccs
    method_1017(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 780 obf: bootstrap.bdn._bcn
    getRGBA(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bdn._ccu
    method_864(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.bdn._bcj
    method_870(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bdn._ccz
    method_887(): ModelRaw_ {
        return ModelRaw_({
            field_1032: this
        });
    }

    #method_7454(arg0: number[], arg1: number[], arg2: number): void {
        for (let var1 = 0; var1 < arg2; var1++) {
            arg1[var1] = Math.cos((var1 * Math.PI * 2) / arg2);
            arg0[var1] = Math.sin((var1 * Math.PI * 2) / arg2);
        }
    }
}
