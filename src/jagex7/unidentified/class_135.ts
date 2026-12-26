import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 780 obf: bootstrap.lh.a
// 780 obf: bootstrap.lh
export class class_135 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 780 obf: bootstrap.lh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bpd
        vertexA: number[];
        // 780 obf: bootstrap._bpf
        vertexB: number[];
        // 780 obf: bootstrap._bpg
        vertexC: number[];
        // 780 obf: bootstrap._bph
        vertexD: number[];
        // 780 obf: bootstrap._bpj
        materialRgba: number;
        // 780 obf: bootstrap._ccy
        field_1034?: number;
        // 780 obf: bootstrap._lio
        field_1035: number[];
        // 780 obf: bootstrap._lir
        field_1036?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1250 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_1034 !== undefined) {
            var5 = arg0.field_1034;
        }
        if (arg0.field_1035 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_1035[0];
            this.#field_2[1] = arg0.field_1035[1];
            this.#field_2[2] = arg0.field_1035[2];
            this.#field_2[3] = arg0.field_1035[3];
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
        if (arg0.field_1036 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 780 obf: bootstrap.lh._ccm
    method_861(): number[][] {
        return this.#field_1;
    }

    // 780 obf: bootstrap.lh._cco
    method_862(): number[] {
        return this.#field_2;
    }

    // 780 obf: bootstrap.lh._ccq
    method_863(): number[][] {
        return this.#field_3;
    }

    // 780 obf: bootstrap.lh._bcn
    getRGBA(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.lh._ccu
    method_864(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.lh._ccz
    method_887(): ModelRaw_ {
        return ModelRaw_({
            field_1032: this
        });
    }
}
