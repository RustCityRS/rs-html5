import { ModelRaw_ } from '../graphics/runetek7/model/ModelRaw';

// 854 obf: bootstrap.bzx.a
// 854 obf: bootstrap.bzx
export class class_80 {
    readonly #field_1: number[][];
    readonly #field_2: number[];
    readonly #field_3: number[][];
    readonly #field_4: number;

    // 854 obf: bootstrap.bzx.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bpk
        vertexA: number[];
        // 854 obf: bootstrap._bpl
        vertexB: number[];
        // 854 obf: bootstrap._bpn
        vertexC: number[];
        // 854 obf: bootstrap._bpp
        vertexD: number[];
        // 854 obf: bootstrap._bpt
        materialRgba: number;
        // 854 obf: bootstrap._cdc
        field_893?: number;
        // 854 obf: bootstrap._lwk
        field_932: number[];
        // 854 obf: bootstrap._lwm
        field_933?: boolean;
    }) {
        if (arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined || arg0.vertexD === undefined || arg0.materialRgba === undefined) {
            throw new Error('1651 ');
        }
        this.#field_4 = arg0.materialRgba;
        let var5 = -1;
        if (arg0.field_893 !== undefined) {
            var5 = arg0.field_893;
        }
        if (arg0.field_932 !== undefined) {
            this.#field_2 = new Array<number>(4);
            this.#field_2[0] = arg0.field_932[0];
            this.#field_2[1] = arg0.field_932[1];
            this.#field_2[2] = arg0.field_932[2];
            this.#field_2[3] = arg0.field_932[3];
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
        if (arg0.field_933 === true) {
            this.#field_3[2] = [0, 1, 2];
            this.#field_3[3] = [0, 2, 3];
        }
    }

    // 854 obf: bootstrap.bzx._ccs
    method_862(): number[][] {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bzx._ccu
    method_863(): number[] {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bzx._ccw
    method_864(): number[][] {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bzx._bcl
    getRGBA(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bzx._ccz
    method_865(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.bzx._cde
    method_875(): ModelRaw_ {
        return ModelRaw_({
            field_892: this
        });
    }
}
