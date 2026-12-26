import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 855 obf: bootstrap.vz.a
// 855 obf: bootstrap.vz
export class class_119 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 855 obf: bootstrap.vz.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bpd
        vertexA: number[];
        // 855 obf: bootstrap._bpg
        vertexB: number[];
        // 855 obf: bootstrap._bph
        vertexC: number[];
        // 855 obf: bootstrap._bpj
        vertexD: number[];
        // 855 obf: bootstrap._bpn
        materialRgba: number;
        // 855 obf: bootstrap._ccq
        field_854?: number;
        // 855 obf: bootstrap._lwh
        field_855: number[];
        // 855 obf: bootstrap._lwj
        field_856?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1442 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_854 !== undefined) {
            var5 = arg0.field_854;
        }
        if (arg0.field_855 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_855[0];
            this.#field_2[1] = arg0.field_855[1];
            this.#field_2[2] = arg0.field_855[2];
            this.#field_2[3] = arg0.field_855[3];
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
        if (arg0.field_856 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 855 obf: bootstrap.vz._cch
    method_726(): number[][] {
        return this.#field_1;
    }

    // 855 obf: bootstrap.vz._ccj
    method_727(): number[] {
        return this.#field_2;
    }

    // 855 obf: bootstrap.vz._cck
    method_728(): number[][] {
        return this.#field_3;
    }

    // 855 obf: bootstrap.vz._bch
    getRGBA(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.vz._ccn
    method_729(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.vz._ccs
    method_751(): ModelRaw_ {
        return ModelRaw_({
            field_853: this
        });
    }
}
