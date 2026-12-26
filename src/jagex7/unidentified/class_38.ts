import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 789 obf: bootstrap.bhf.a
// 789 obf: bootstrap.bhf
export class class_38 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 789 obf: bootstrap.bhf.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bpb
        vertexA: number[];
        // 789 obf: bootstrap._bpd
        vertexB: number[];
        // 789 obf: bootstrap._bpf
        vertexC: number[];
        // 789 obf: bootstrap._bph
        vertexD: number[];
        // 789 obf: bootstrap._bpl
        materialRgba: number;
        // 789 obf: bootstrap._cdc
        field_570?: number;
        // 789 obf: bootstrap._lmv
        field_571: number[];
        // 789 obf: bootstrap._lmw
        field_572?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1074 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_570 !== undefined) {
            var5 = arg0.field_570;
        }
        if (arg0.field_571 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_571[0];
            this.#field_2[1] = arg0.field_571[1];
            this.#field_2[2] = arg0.field_571[2];
            this.#field_2[3] = arg0.field_571[3];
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
        if (arg0.field_572 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 789 obf: bootstrap.bhf._ccu
    method_385(): number[][] {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bhf._ccv
    method_386(): number[] {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bhf._ccw
    method_387(): number[][] {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bhf._bbx
    getRGBA(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bhf._ccz
    method_388(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.bhf._cdd
    method_411(): ModelRaw_ {
        return ModelRaw_({
            field_568: this
        });
    }
}
