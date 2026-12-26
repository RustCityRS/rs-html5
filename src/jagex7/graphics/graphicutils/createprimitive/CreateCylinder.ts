import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 855 obf: bootstrap.yd.a
// 855 obf: bootstrap.yd
export class CreateCylinder {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 855 obf: bootstrap.yd.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._gji
        field_1887: number;
        // 855 obf: bootstrap._bpn
        materialRgba: number;
        // 855 obf: bootstrap._ccq
        field_854?: number;
    }) {
        if (arg0.field_1887 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1011 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1887;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_854 !== undefined) {
            var6 = arg0.field_854;
        }
        const var8 = new Array<number>(var7);
        const var9 = new Array<number>(var7);
        this.#method_7812(var9, var8, var7);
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

    // 855 obf: bootstrap.yd._cch
    method_726(): number[][] {
        return this.#field_1;
    }

    // 855 obf: bootstrap.yd._ccj
    method_727(): number[] {
        return this.#field_2;
    }

    // 855 obf: bootstrap.yd._cck
    method_728(): number[][] {
        return this.#field_3;
    }

    // 855 obf: bootstrap.yd._ccl
    method_1025(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 855 obf: bootstrap.yd._bch
    getRGBA(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.yd._ccn
    method_729(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.yd._bcc
    method_735(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.yd._ccs
    method_751(): ModelRaw_ {
        return ModelRaw_({
            field_853: this
        });
    }

    #method_7812(arg0: number[], arg1: number[], arg2: number): void {
        for (let var1 = 0; var1 < arg2; var1++) {
            arg1[var1] = Math.cos((var1 * Math.PI * 2) / arg2);
            arg0[var1] = Math.sin((var1 * Math.PI * 2) / arg2);
        }
    }
}
