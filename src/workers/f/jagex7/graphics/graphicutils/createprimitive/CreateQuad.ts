import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 854 obf: f.ehe.a
// 854 obf: f.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 854 obf: f.ehe.<init>
    constructor(arg0: {
        // 854 obf: f._bpk
        vertexA: number[];
        // 854 obf: f._bpl
        vertexB: number[];
        // 854 obf: f._bpn
        vertexC: number[];
        // 854 obf: f._cbo
        vertexD: number[];
        // 854 obf: f._bpt
        materialRgba: number;
        // 854 obf: f._coz
        field_7727?: number;
        // 854 obf: f._ser
        field_7764: number[];
        // 854 obf: f._sev
        field_7765?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7727 !== undefined) {
            var5 = arg0.field_7727;
        }
        if (arg0.field_7764 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7764[0];
            this.#field_2[1] = arg0.field_7764[1];
            this.#field_2[2] = arg0.field_7764[2];
            this.#field_2[3] = arg0.field_7764[3];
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
        if (arg0.field_7765 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 854 obf: f.ehe._coq
    method_5882(): number[][] {
        return this.#field_1;
    }

    // 854 obf: f.ehe._cor
    method_5883(): number[] {
        return this.#field_2;
    }

    // 854 obf: f.ehe._cot
    method_5884(): number[][] {
        return this.#field_3;
    }

    // 854 obf: f.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 854 obf: f.ehe._cov
    method_5885(): undefined {
        return undefined;
    }

    // 854 obf: f.ehe._cpa
    method_5947(): ModelRaw {
        return ModelRaw({
            field_7667: this
        });
    }
}
