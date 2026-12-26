import { ModelRaw_ } from '../../runetek7/model/ModelRaw';

// 858 obf: bootstrap.bag.a
// 858 obf: bootstrap.bag
export class CreateQuad {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 858 obf: bootstrap.bag.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bpw
        vertexA: number[];
        // 858 obf: bootstrap._bpy
        vertexB: number[];
        // 858 obf: bootstrap._bqa
        vertexC: number[];
        // 858 obf: bootstrap._bqc
        vertexD: number[];
        // 858 obf: bootstrap._bqf
        materialRgba: number;
        // 858 obf: bootstrap._cdx
        field_572?: number;
        // 858 obf: bootstrap._lwb
        field_573: number[];
        // 858 obf: bootstrap._lwd
        field_574?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1515 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_572 !== undefined) {
            var5 = arg0.field_572;
        }
        if (arg0.field_573 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_573[0];
            this.#field_2[1] = arg0.field_573[1];
            this.#field_2[2] = arg0.field_573[2];
            this.#field_2[3] = arg0.field_573[3];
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
        if (arg0.field_574 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 858 obf: bootstrap.bag._cdm
    method_562(): number[][] {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bag._cdn
    method_563(): number[] {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bag._cdp
    method_564(): number[][] {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bag._bco
    getRGBA(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bag._cdt
    method_565(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.bag._cdz
    method_567(): ModelRaw_ {
        return ModelRaw_({
            field_571: this
        });
    }
}
