import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 858 obf: bootstrap.bmb.a
// 858 obf: bootstrap.bmb
export class CreateCylinder {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 858 obf: bootstrap.bmb.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gie
        field_950: number;
        // 858 obf: bootstrap._bqf
        materialRgba: number;
        // 858 obf: bootstrap._cdx
        field_572?: number;
    }) {
        if (arg0.field_950 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1084 ');
        }
        let var6 = -1;

        const var7 = arg0.field_950;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_572 !== undefined) {
            var6 = arg0.field_572;
        }
        const var8 = new Array<number>(var7);
        const var9 = new Array<number>(var7);
        this.#method_6467(var9, var8, var7);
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

    // 858 obf: bootstrap.bmb._cdm
    method_562(): number[][] {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bmb._cdn
    method_563(): number[] {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bmb._cdp
    method_564(): number[][] {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bmb._cdr
    method_568(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.bmb._bco
    getRGBA(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bmb._cdt
    method_565(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.bmb._bci
    method_236(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bmb._cdz
    method_567(): ModelRaw_ {
        return ModelRaw_({
            field_571: this
        });
    }

    #method_6467(arg0: number[], arg1: number[], arg2: number): void {
        for (let var1 = 0; var1 < arg2; var1++) {
            arg1[var1] = Math.cos((var1 * Math.PI * 2) / arg2);
            arg0[var1] = Math.sin((var1 * Math.PI * 2) / arg2);
        }
    }
}
