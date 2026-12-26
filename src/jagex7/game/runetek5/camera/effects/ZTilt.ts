import { mat4 } from '../../../../glMatrix/mat4';
import { CameraEffectType } from './CameraEffectType';

// 858 obf: bootstrap.bqm
export interface ZTilt {
    // 858 obf: bootstrap.bqm._dtl
    method_2259: () => number;

    // 858 obf: bootstrap.bqm._dtm
    method_2260: () => unknown;

    // 858 obf: bootstrap.bqm._dtn
    method_2262: (arg0: number) => void;

    // 858 obf: bootstrap.bqm._jp
    update: (arg0?: unknown) => void;

    // 858 obf: bootstrap.bqm.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.bqm._jz
    method_1457: (arg0: {
        // 858 obf: bootstrap._jfe
        gFloat: () => number;
    }) => void;
}

// 858 obf: bootstrap.bqm.a
// 858 obf: bootstrap.bqm
export const ZTilt = (arg0: {
    // 858 obf: bootstrap._dto
    field_1963: number;
    // 858 obf: bootstrap._dtq
    field_1968: number;
    // 858 obf: bootstrap._kb
    field_853?: { gFloat: () => number };
}) => {
    const var1 = CameraEffectType.Z_TILT;

    let var2: number;

    let var3: number;

    const var4: ZTilt = {
        // 858 obf: bootstrap.bqm._dtl
        method_2259(): number {
            return var1;
        },

        // 858 obf: bootstrap.bqm._dtm
        method_2260() {
            return var2;
        },

        // 858 obf: bootstrap.bqm._dtn
        method_2262(arg0: number): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.bqm._jp
        update(arg0?: unknown): void {},

        // 858 obf: bootstrap.bqm.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.rotateZ(arg0, var3);
        },

        // 858 obf: bootstrap.bqm._jz
        method_1457(arg0): void {
            var3 = arg0.gFloat();
        }
    };
    if (arg0.field_1963 !== undefined && arg0.field_1968 !== undefined) {
        var2 = arg0.field_1963;
        var3 = arg0.field_1968;
    } else if (arg0.field_1963 !== undefined && arg0.field_853 !== undefined) {
        var2 = arg0.field_1963;
        var3 = arg0.field_853.gFloat();
    } else {
        throw new Error('964 ');
    }

    return var4;
};
