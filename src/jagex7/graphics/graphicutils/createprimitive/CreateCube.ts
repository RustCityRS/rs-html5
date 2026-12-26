import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 854 obf: bootstrap.bet.a
// 854 obf: bootstrap.bet
export class CreateCube {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    #field_4: number;
    #field_5: number[] | undefined;

    // 854 obf: bootstrap.bet.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.position
        position: number[] | Float32Array;
        // 854 obf: bootstrap.size
        size: number[];
        // 854 obf: bootstrap._bpt
        materialRgba: number;
        // 854 obf: bootstrap._cdc
        field_893?: number;
    }) {
        if (arg0.position === undefined || arg0.size === undefined || arg0.materialRgba === undefined) {
            throw new Error('1038 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var6 = -1;
        if (arg0.field_893 !== undefined) {
            var6 = arg0.field_893;
        }
        const var7 = arg0.position[0];
        const var8 = arg0.position[1];
        const var9 = arg0.position[2];
        const var10 = arg0.size[0] / 2;
        const var11 = arg0.size[1] / 2;
        const var12 = arg0.size[2] / 2;
        this.#field_1 = new Array<number[]>(8);
        this.#field_2 = new Array<number>(8);
        this.#field_1[0] = [var7 - var10, var8 - var11, var9 - var12];
        this.#field_2[0] = var6;
        this.#field_1[1] = [var7 - var10, var8 - var11, var9 + var12];
        this.#field_2[1] = var6;
        this.#field_1[2] = [var7 + var10, var8 - var11, var9 + var12];
        this.#field_2[2] = var6;
        this.#field_1[3] = [var7 + var10, var8 - var11, var9 - var12];
        this.#field_2[3] = var6;
        this.#field_1[4] = [var7 - var10, var8 + var11, var9 - var12];
        this.#field_2[4] = var6;
        this.#field_1[5] = [var7 - var10, var8 + var11, var9 + var12];
        this.#field_2[5] = var6;
        this.#field_1[6] = [var7 + var10, var8 + var11, var9 + var12];
        this.#field_2[6] = var6;
        this.#field_1[7] = [var7 + var10, var8 + var11, var9 - var12];
        this.#field_2[7] = var6;
        this.#field_3 = new Array<number[]>(12);
        this.#field_3[0] = [0, 1, 2];
        this.#field_3[1] = [0, 2, 3];
        this.#field_3[2] = [0, 7, 4];
        this.#field_3[3] = [0, 3, 7];
        this.#field_3[4] = [3, 6, 7];
        this.#field_3[5] = [3, 2, 6];
        this.#field_3[6] = [2, 5, 6];
        this.#field_3[7] = [2, 1, 5];
        this.#field_3[8] = [1, 4, 5];
        this.#field_3[9] = [1, 0, 4];
        this.#field_3[10] = [4, 6, 5];
        this.#field_3[11] = [4, 7, 6];
    }

    // 854 obf: bootstrap.bet._ccs
    method_862(): number[][] {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bet._ccu
    method_863(): number[] {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bet._ccw
    method_864(): number[][] {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bet._bcl
    getRGBA(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bet._ccx
    method_873(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.bet._ccz
    method_865(): number[] | undefined {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bet._cda
    method_874(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number): undefined {
        if (this.#field_5 === undefined) {
            this.#field_5 = new Array<number>(8);
            for (let var1 = 0; var1 < 8; var1++) {
                this.#field_5[var1] = arg3;
            }
            return;
        }
        let var2: number;
        if (arg1) {
            if (arg0) {
                var2 = arg2 ? 6 : 7;
            } else {
                var2 = arg2 ? 5 : 4;
            }
        } else if (arg0) {
            var2 = arg2 ? 2 : 3;
        } else {
            var2 = arg2 ? 1 : 0;
        }

        this.#field_5[var2] = arg3;
    }

    // 854 obf: bootstrap.bet._cde
    method_875(): ModelRaw_ {
        return ModelRaw_({
            field_892: this
        });
    }
}
