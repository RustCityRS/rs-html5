import { vec3 } from '../../../../glMatrix/vec3';

// 858 obf: bootstrap.pk.a
// 858 obf: bootstrap.pk
export class BSplineQuadraticSegment {
    readonly #field_1;

    // 858 obf: bootstrap.pk.<init>
    constructor() {
        this.#field_1 = new Array<Float32Array>(3);
        for (let var2 = 0; var2 < 3; var2++) {
            this.#field_1[var2] = vec3.create();
        }
    }

    // 858 obf: bootstrap.pk.getControlPoint
    getControlPoint(arg0: number, arg1: Float32Array | number[]): void {
        vec3.set(this.#field_1[arg0], arg1);
    }

    // 858 obf: bootstrap.pk.setControlPoint
    setControlPoint(arg0: number, arg1: Float64Array): void {
        vec3.set(arg1, this.#field_1[arg0]);
    }

    // 858 obf: bootstrap.pk.getWorldPosition
    getWorldPosition(arg0: number, arg1: number[]): void {
        const var1_2 = (1 - arg0) * (1 - arg0);
        const var2 = 2 * arg0 * (1 - arg0);
        const var3 = arg0 * arg0;
        for (let var4 = 0; var4 < 3; var4++) {
            arg1[var4] = this.#field_1[0][var4] * var1_2 + this.#field_1[1][var4] * var2 + this.#field_1[2][var4] * var3;
        }
    }
}
