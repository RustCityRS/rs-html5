import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 789 obf: bootstrap.bry.a
// 789 obf: bootstrap.bry
export class CreateCylinder {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 789 obf: bootstrap.bry.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ggq
        field_934: number;
        // 789 obf: bootstrap._bpl
        materialRgba: number;
        // 789 obf: bootstrap._cdc
        field_570?: number;
    }) {
        if (arg0.field_934 === undefined || arg0.materialRgba === undefined) {
            throw new Error('649 ');
        }
        let var6 = -1;

        const var7 = arg0.field_934;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_570 !== undefined) {
            var6 = arg0.field_570;
        }
        const var8 = new Array<number>(var7);
        const var9 = new Array<number>(var7);
        this.#method_7500(var9, var8, var7);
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

    // 789 obf: bootstrap.bry._ccu
    method_385(): number[][] {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bry._ccv
    method_386(): number[] {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bry._ccw
    method_387(): number[][] {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bry._ccy
    method_934(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 789 obf: bootstrap.bry._bbx
    getRGBA(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bry._ccz
    method_388(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.bry._bbt
    method_394(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bry._cdd
    method_411(): ModelRaw_ {
        return ModelRaw_({
            field_568: this
        });
    }

    #method_7500(arg0: number[], arg1: number[], arg2: number): void {
        for (let var1 = 0; var1 < arg2; var1++) {
            arg1[var1] = Math.cos((var1 * Math.PI * 2) / arg2);
            arg0[var1] = Math.sin((var1 * Math.PI * 2) / arg2);
        }
    }
}
