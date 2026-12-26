import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 855 obf: f.ehe.a
// 855 obf: f.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 855 obf: f.ehe.<init>
    constructor(arg0: {
        // 855 obf: f._bpd
        vertexA: number[];
        // 855 obf: f._bpg
        vertexB: number[];
        // 855 obf: f._bph
        vertexC: number[];
        // 855 obf: f._cbo
        vertexD: number[];
        // 855 obf: f._bpn
        materialRgba: number;
        // 855 obf: f._coz
        field_7720?: number;
        // 855 obf: f._ser
        field_7756: number[];
        // 855 obf: f._sev
        field_7757?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7720 !== undefined) {
            var5 = arg0.field_7720;
        }
        if (arg0.field_7756 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7756[0];
            this.#field_2[1] = arg0.field_7756[1];
            this.#field_2[2] = arg0.field_7756[2];
            this.#field_2[3] = arg0.field_7756[3];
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
        if (arg0.field_7757 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 855 obf: f.ehe._coq
    method_5888(): number[][] {
        return this.#field_1;
    }

    // 855 obf: f.ehe._cor
    method_5889(): number[] {
        return this.#field_2;
    }

    // 855 obf: f.ehe._cot
    method_5890(): number[][] {
        return this.#field_3;
    }

    // 855 obf: f.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 855 obf: f.ehe._cov
    method_5891(): undefined {
        return undefined;
    }

    // 855 obf: f.ehe._cpa
    method_5957(): ModelRaw {
        return ModelRaw({
            field_7660: this
        });
    }
}
