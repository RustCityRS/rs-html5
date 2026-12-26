import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 783 obf: e.ehe.a
// 783 obf: e.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 783 obf: e.ehe.<init>
    constructor(arg0: {
        // 783 obf: e._box
        vertexA: number[];
        // 783 obf: e._boy
        vertexB: number[];
        // 783 obf: e._boz
        vertexC: number[];
        // 783 obf: e._cbo
        vertexD: number[];
        // 783 obf: e._bpf
        materialRgba: number;
        // 783 obf: e._coz
        field_7415?: number;
        // 783 obf: e._ser
        field_7448: number[];
        // 783 obf: e._sev
        field_7449?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7415 !== undefined) {
            var5 = arg0.field_7415;
        }
        if (arg0.field_7448 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7448[0];
            this.#field_2[1] = arg0.field_7448[1];
            this.#field_2[2] = arg0.field_7448[2];
            this.#field_2[3] = arg0.field_7448[3];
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
        if (arg0.field_7449 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 783 obf: e.ehe._coq
    method_5661(): number[][] {
        return this.#field_1;
    }

    // 783 obf: e.ehe._cor
    method_5662(): number[] {
        return this.#field_2;
    }

    // 783 obf: e.ehe._cot
    method_5663(): number[][] {
        return this.#field_3;
    }

    // 783 obf: e.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 783 obf: e.ehe._cov
    method_5664(): undefined {
        return undefined;
    }

    // 783 obf: e.ehe._cpa
    method_5730(): ModelRaw {
        return ModelRaw({
            field_7355: this
        });
    }
}
