import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 783 obf: bootstrap.gk.a
// 783 obf: bootstrap.gk
export class class_109 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 783 obf: bootstrap.gk.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._gdl
        field_1265: number;
        // 783 obf: bootstrap._bpf
        materialRgba: number;
        // 783 obf: bootstrap._cci
        field_1266?: number;
    }) {
        if (arg0.field_1265 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1359 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1265;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_1266 !== undefined) {
            var6 = arg0.field_1266;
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

    // 783 obf: bootstrap.gk._cby
    method_1127(): number[][] {
        return this.#field_1;
    }

    // 783 obf: bootstrap.gk._cbz
    method_1128(): number[] {
        return this.#field_2;
    }

    // 783 obf: bootstrap.gk._cca
    method_1129(): number[][] {
        return this.#field_3;
    }

    // 783 obf: bootstrap.gk._ccc
    method_1137(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 783 obf: bootstrap.gk._bcc
    getRGBA(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.gk._cce
    method_1130(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.gk._bbv
    method_1092(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.gk._cck
    method_1138(): ModelRaw_ {
        return ModelRaw_({
            field_1264: this
        });
    }
}
