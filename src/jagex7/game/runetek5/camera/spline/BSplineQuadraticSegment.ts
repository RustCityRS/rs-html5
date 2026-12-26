import { vec3 } from '../../../../glMatrix/vec3';

// 854 obf: bootstrap.bne.a
// 854 obf: bootstrap.bne
export class BSplineQuadraticSegment {
    readonly #field_1;

    // 854 obf: bootstrap.bne.<init>
    constructor() {
        this.#field_1 = new Array<Float32Array>(3);
        for (let var2 = 0; var2 < 3; var2++) {
            this.#field_1[var2] = vec3.create();
        }
    }

    // 854 obf: bootstrap.bne.getControlPoint
    getControlPoint(arg0: number, arg1: unknown): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike>, arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(
            this.#field_1[arg0],
            arg1
        );
    }

    // 854 obf: bootstrap.bne.setControlPoint
    setControlPoint(arg0: number, arg1: unknown): void {
        vec3.set(arg1 as unknown[], this.#field_1[arg0]);
    }

    // 854 obf: bootstrap.bne.getWorldPosition
    getWorldPosition(arg0: number, arg1: number[]): void {
        const var1_2 = (1 - arg0) * (1 - arg0);
        const var2 = 2 * arg0 * (1 - arg0);
        const var3 = arg0 * arg0;
        for (let var4 = 0; var4 < 3; var4++) {
            arg1[var4] = this.#field_1[0][var4] * var1_2 + this.#field_1[1][var4] * var2 + this.#field_1[2][var4] * var3;
        }
    }
}
