import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 822 obf: e.ehe.a
// 822 obf: e.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 822 obf: e.ehe.<init>
    constructor(arg0: {
        // 822 obf: e._bpd
        vertexA: number[];
        // 822 obf: e._bpf
        vertexB: number[];
        // 822 obf: e._bph
        vertexC: number[];
        // 822 obf: e._cbo
        vertexD: number[];
        // 822 obf: e._bpl
        materialRgba: number;
        // 822 obf: e._coz
        field_7747?: number;
        // 822 obf: e._ser
        field_7784: number[];
        // 822 obf: e._sev
        field_7785?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7747 !== undefined) {
            var5 = arg0.field_7747;
        }
        if (arg0.field_7784 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7784[0];
            this.#field_2[1] = arg0.field_7784[1];
            this.#field_2[2] = arg0.field_7784[2];
            this.#field_2[3] = arg0.field_7784[3];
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
        if (arg0.field_7785 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 822 obf: e.ehe._coq
    method_5896(): number[][] {
        return this.#field_1;
    }

    // 822 obf: e.ehe._cor
    method_5897(): number[] {
        return this.#field_2;
    }

    // 822 obf: e.ehe._cot
    method_5898(): number[][] {
        return this.#field_3;
    }

    // 822 obf: e.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 822 obf: e.ehe._cov
    method_5899(): undefined {
        return undefined;
    }

    // 822 obf: e.ehe._cpa
    method_5965(): ModelRaw {
        return ModelRaw({
            field_7687: this
        });
    }
}
