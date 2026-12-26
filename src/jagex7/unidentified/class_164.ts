import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 783 obf: bootstrap.xl.a
// 783 obf: bootstrap.xl
export class class_164 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 783 obf: bootstrap.xl.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._box
        vertexA: number[];
        // 783 obf: bootstrap._boy
        vertexB: number[];
        // 783 obf: bootstrap._boz
        vertexC: number[];
        // 783 obf: bootstrap._bpb
        vertexD: number[];
        // 783 obf: bootstrap._bpf
        materialRgba: number;
        // 783 obf: bootstrap._cci
        field_1266?: number;
        // 783 obf: bootstrap._lif
        field_1495: number[];
        // 783 obf: bootstrap._lih
        field_1496?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1534 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_1266 !== undefined) {
            var5 = arg0.field_1266;
        }
        if (arg0.field_1495 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_1495[0];
            this.#field_2[1] = arg0.field_1495[1];
            this.#field_2[2] = arg0.field_1495[2];
            this.#field_2[3] = arg0.field_1495[3];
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
        if (arg0.field_1496 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 783 obf: bootstrap.xl._cby
    method_1127(): number[][] {
        return this.#field_1;
    }

    // 783 obf: bootstrap.xl._cbz
    method_1128(): number[] {
        return this.#field_2;
    }

    // 783 obf: bootstrap.xl._cca
    method_1129(): number[][] {
        return this.#field_3;
    }

    // 783 obf: bootstrap.xl._bcc
    getRGBA(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.xl._cce
    method_1130(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.xl._cck
    method_1138(): ModelRaw_ {
        return ModelRaw_({
            field_1264: this
        });
    }
}
