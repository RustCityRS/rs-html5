import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 789 obf: bootstrap.bfa.a
// 789 obf: bootstrap.bfa
export class class_26 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    readonly #field_5 = -1;

    // 789 obf: bootstrap.bfa.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ggq
        field_934: number;
        // 789 obf: bootstrap._bpl
        materialRgba: number;
        // 789 obf: bootstrap._cdc
        field_570?: number;
    }) {
        if (arg0.field_934 === undefined || arg0.materialRgba === undefined) {
            throw new Error('897 ');
        }
        let var6 = -1;

        const var7 = arg0.field_934;
        this.#field_4 = arg0.materialRgba;
        if (arg0.field_570 !== undefined) {
            var6 = arg0.field_570;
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

    // 789 obf: bootstrap.bfa._ccu
    method_385(): number[][] {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bfa._ccv
    method_386(): number[] {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bfa._ccw
    method_387(): number[][] {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bfa._ccy
    method_934(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 789 obf: bootstrap.bfa._bbx
    getRGBA(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bfa._ccz
    method_388(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.bfa._bbt
    method_394(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bfa._cdd
    method_411(): ModelRaw_ {
        return ModelRaw_({
            field_568: this
        });
    }
}
