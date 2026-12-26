import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 831 obf: d.ehe.a
// 831 obf: d.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 831 obf: d.ehe.<init>
    constructor(arg0: {
        // 831 obf: d._bqf
        vertexA: number[];
        // 831 obf: d._bqg
        vertexB: number[];
        // 831 obf: d._bqi
        vertexC: number[];
        // 831 obf: d._cbo
        vertexD: number[];
        // 831 obf: d._bqn
        materialRgba: number;
        // 831 obf: d._coz
        field_7791?: number;
        // 831 obf: d._ser
        field_7828: number[];
        // 831 obf: d._sev
        field_7829?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7791 !== undefined) {
            var5 = arg0.field_7791;
        }
        if (arg0.field_7828 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7828[0];
            this.#field_2[1] = arg0.field_7828[1];
            this.#field_2[2] = arg0.field_7828[2];
            this.#field_2[3] = arg0.field_7828[3];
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
        if (arg0.field_7829 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 831 obf: d.ehe._coq
    method_5871(): number[][] {
        return this.#field_1;
    }

    // 831 obf: d.ehe._cor
    method_5872(): number[] {
        return this.#field_2;
    }

    // 831 obf: d.ehe._cot
    method_5873(): number[][] {
        return this.#field_3;
    }

    // 831 obf: d.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 831 obf: d.ehe._cov
    method_5874(): undefined {
        return undefined;
    }

    // 831 obf: d.ehe._cpa
    method_5940(): ModelRaw {
        return ModelRaw({
            field_7731: this
        });
    }
}
