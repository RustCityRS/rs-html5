import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 854 obf: bootstrap.btp.a
// 854 obf: bootstrap.btp
export class class_56 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 854 obf: bootstrap.btp.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._gjn
        field_1397: number;
        // 854 obf: bootstrap._bpt
        materialRgba: number;
        // 854 obf: bootstrap._cdc
        field_893?: number;
    }) {
        if (arg0.field_1397 === undefined || arg0.materialRgba === undefined) {
            throw new Error('1469 ');
        }
        let var6 = -1;

        const var7 = arg0.field_1397;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_893 !== undefined) {
            var6 = arg0.field_893;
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

    // 854 obf: bootstrap.btp._ccs
    method_862(): number[][] {
        return this.#field_1;
    }

    // 854 obf: bootstrap.btp._ccu
    method_863(): number[] {
        return this.#field_2;
    }

    // 854 obf: bootstrap.btp._ccw
    method_864(): number[][] {
        return this.#field_3;
    }

    // 854 obf: bootstrap.btp._ccx
    method_873(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.btp._bcl
    getRGBA(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.btp._ccz
    method_865(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.btp._bcg
    method_727(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.btp._cde
    method_875(): ModelRaw_ {
        return ModelRaw_({
            field_892: this
        });
    }
}
