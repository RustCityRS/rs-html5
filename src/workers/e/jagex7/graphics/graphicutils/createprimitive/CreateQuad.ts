import { ModelRaw } from '../../runetek7/model/ModelRaw';

// 789 obf: e.ehe.a
// 789 obf: e.ehe
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 789 obf: e.ehe.<init>
    constructor(arg0: {
        // 789 obf: e._bpb
        vertexA: number[];
        // 789 obf: e._bpd
        vertexB: number[];
        // 789 obf: e._bpf
        vertexC: number[];
        // 789 obf: e._cbo
        vertexD: number[];
        // 789 obf: e._bpl
        materialRgba: number;
        // 789 obf: e._coz
        field_7523?: number;
        // 789 obf: e._ser
        field_7560: number[];
        // 789 obf: e._sev
        field_7561?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1705 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_7523 !== undefined) {
            var5 = arg0.field_7523;
        }
        if (arg0.field_7560 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_7560[0];
            this.#field_2[1] = arg0.field_7560[1];
            this.#field_2[2] = arg0.field_7560[2];
            this.#field_2[3] = arg0.field_7560[3];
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
        if (arg0.field_7561 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 789 obf: e.ehe._coq
    method_5745(): number[][] {
        return this.#field_1;
    }

    // 789 obf: e.ehe._cor
    method_5746(): number[] {
        return this.#field_2;
    }

    // 789 obf: e.ehe._cot
    method_5747(): number[][] {
        return this.#field_3;
    }

    // 789 obf: e.ehe._wq
    getRGBA(): number {
        return this.#field_4;
    }

    // 789 obf: e.ehe._cov
    method_5748(): undefined {
        return undefined;
    }

    // 789 obf: e.ehe._cpa
    method_5812(): ModelRaw {
        return ModelRaw({
            field_7463: this
        });
    }
}
