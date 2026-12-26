import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 858 obf: bootstrap.rj.a
// 858 obf: bootstrap.rj
export class CreateSphere {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 858 obf: bootstrap.rj.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gie
        field_950: number;
        // 858 obf: bootstrap._bqf
        materialRgba: number;
        // 858 obf: bootstrap._cdx
        field_572?: number;
    }) {
        if (arg0.field_950 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1333 ');
        }
        let var6 = -1;

        const var7 = arg0.field_950;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_572 !== undefined) {
            var6 = arg0.field_572;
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

    // 858 obf: bootstrap.rj._cdm
    method_562(): number[][] {
        return this.#field_1;
    }

    // 858 obf: bootstrap.rj._cdn
    method_563(): number[] {
        return this.#field_2;
    }

    // 858 obf: bootstrap.rj._cdp
    method_564(): number[][] {
        return this.#field_3;
    }

    // 858 obf: bootstrap.rj._cdr
    method_568(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.rj._bco
    getRGBA(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.rj._cdt
    method_565(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.rj._bci
    method_236(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.rj._cdz
    method_567(): ModelRaw_ {
        return ModelRaw_({
            field_571: this
        });
    }
}
