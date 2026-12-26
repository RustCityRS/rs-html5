import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 858 obf: f.ehe.a
// 858 obf: f.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 858 obf: f.ehe.<init>
    constructor(arg0: {
        // 858 obf: f._cbl
        vertexA: number[];
        // 858 obf: f._cbm
        vertexB: number[];
        // 858 obf: f._cbn
        vertexC: number[];
        // 858 obf: f._cbo
        vertexD: number[];
        // 858 obf: f._wu
        materialRgba: number;
        // 858 obf: f._coz
        field_6003?: number;
        // 858 obf: f._ser
        field_6040: number[];
        // 858 obf: f._sev
        field_6041?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_6003 !== undefined) {
            var5 = arg0.field_6003;
        }
        if (arg0.field_6040 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_6040[0];
            this.#field_2[1] = arg0.field_6040[1];
            this.#field_2[2] = arg0.field_6040[2];
            this.#field_2[3] = arg0.field_6040[3];
        } else {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = var5;
            this.#field_2[1] = var5;
            this.#field_2[2] = var5;
            this.#field_2[3] = var5;
        }
        this.#field_1 = new Array<number[]>(4);
        this.#field_1[0] = arg0.vertexA;
        this.#field_1[1] = arg0.vertexB;
        this.#field_1[2] = arg0.vertexC;
        this.#field_1[3] = arg0.vertexD;
        this.#field_3 = new Array<number[]>(2);
        this.#field_3[0] = [0, 2, 1];
        this.#field_3[1] = [0, 3, 2];
        if (arg0.field_6041 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 858 obf: f.ehe._coq
    method_4695(): number[][] {
        return this.#field_1;
    }

    // 858 obf: f.ehe._cor
    method_4696(): number[] {
        return this.#field_2;
    }

    // 858 obf: f.ehe._cot
    method_4697(): number[][] {
        return this.#field_3;
    }

    // 858 obf: f.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 858 obf: f.ehe._cov
    method_4698(): undefined {
        return undefined;
    }

    // 858 obf: f.ehe._cpa
    method_4764(): ModelRaw {
        return ModelRaw({
            field_5943: this
        });
    }
}
