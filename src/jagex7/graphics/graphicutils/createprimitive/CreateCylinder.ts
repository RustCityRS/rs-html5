import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 854 obf: bootstrap.dl.a
// 854 obf: bootstrap.dl
export class CreateCylinder {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 854 obf: bootstrap.dl.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._gjn
        field_1397: number;
        // 854 obf: bootstrap._bpt
        materialRgba: number;
        // 854 obf: bootstrap._cdc
        field_893?: number;
    }) {
        if (arg0.field_1397 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1220 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1397;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_893 !== undefined) {
            var6 = arg0.field_893;
        }
        const var8 = new Array<number>(var7);
        const var9 = new Array<number>(var7);
        this.#method_7784(var9, var8, var7);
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

    // 854 obf: bootstrap.dl._ccs
    method_862(): number[][] {
        return this.#field_1;
    }

    // 854 obf: bootstrap.dl._ccu
    method_863(): number[] {
        return this.#field_2;
    }

    // 854 obf: bootstrap.dl._ccw
    method_864(): number[][] {
        return this.#field_3;
    }

    // 854 obf: bootstrap.dl._ccx
    method_873(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.dl._bcl
    getRGBA(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.dl._ccz
    method_865(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.dl._bcg
    method_727(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.dl._cde
    method_875(): ModelRaw_ {
        return ModelRaw_({
            field_892: this
        });
    }

    #method_7784(arg0: number[], arg1: number[], arg2: number): void {
        for (let var1 = 0; var1 < arg2; var1++) {
            arg1[var1] = Math.cos((var1 * Math.PI * 2) / arg2);
            arg0[var1] = Math.sin((var1 * Math.PI * 2) / arg2);
        }
    }
}
