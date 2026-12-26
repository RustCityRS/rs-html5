import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 831 obf: bootstrap.zx.a
// 831 obf: bootstrap.zx
export class class_139 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 831 obf: bootstrap.zx.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bqf
        vertexA: number[];
        // 831 obf: bootstrap._bqg
        vertexB: number[];
        // 831 obf: bootstrap._bqi
        vertexC: number[];
        // 831 obf: bootstrap._bqk
        vertexD: number[];
        // 831 obf: bootstrap._bqn
        materialRgba: number;
        // 831 obf: bootstrap._cdw
        field_1517?: number;
        // 831 obf: bootstrap._lxj
        field_1519: number[];
        // 831 obf: bootstrap._lxk
        field_1520?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('646 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_1517 !== undefined) {
            var5 = arg0.field_1517;
        }
        if (arg0.field_1519 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_1519[0];
            this.#field_2[1] = arg0.field_1519[1];
            this.#field_2[2] = arg0.field_1519[2];
            this.#field_2[3] = arg0.field_1519[3];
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
        if (arg0.field_1520 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 831 obf: bootstrap.zx._cdm
    method_306(): number[][] {
        return this.#field_1;
    }

    // 831 obf: bootstrap.zx._cdn
    method_307(): number[] {
        return this.#field_2;
    }

    // 831 obf: bootstrap.zx._cdp
    method_308(): number[][] {
        return this.#field_3;
    }

    // 831 obf: bootstrap.zx._bdb
    getRGBA(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.zx._cds
    method_309(): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.zx._cdx
    method_1056(): ModelRaw_ {
        return ModelRaw_({
            field_890: this
        });
    }
}
