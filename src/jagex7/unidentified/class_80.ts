import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 822 obf: bootstrap.byd.a
// 822 obf: bootstrap.byd
export class class_80 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 822 obf: bootstrap.byd.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bpd
        vertexA: number[];
        // 822 obf: bootstrap._bpf
        vertexB: number[];
        // 822 obf: bootstrap._bph
        vertexC: number[];
        // 822 obf: bootstrap._bpi
        vertexD: number[];
        // 822 obf: bootstrap._bpl
        materialRgba: number;
        // 822 obf: bootstrap._ccq
        field_972?: number;
        // 822 obf: bootstrap._lrd
        field_1266: number[];
        // 822 obf: bootstrap._lrf
        field_1267?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1383 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_972 !== undefined) {
            var5 = arg0.field_972;
        }
        if (arg0.field_1266 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_1266[0];
            this.#field_2[1] = arg0.field_1266[1];
            this.#field_2[2] = arg0.field_1266[2];
            this.#field_2[3] = arg0.field_1266[3];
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
        if (arg0.field_1267 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 822 obf: bootstrap.byd._cch
    method_904(): number[][] {
        return this.#field_1;
    }

    // 822 obf: bootstrap.byd._ccj
    method_905(): number[] {
        return this.#field_2;
    }

    // 822 obf: bootstrap.byd._ccl
    method_906(): number[][] {
        return this.#field_3;
    }

    // 822 obf: bootstrap.byd._bcs
    getRGBA(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.byd._cco
    method_907(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.byd._ccr
    method_916(): ModelRaw_ {
        return ModelRaw_({
            field_967: this
        });
    }
}
