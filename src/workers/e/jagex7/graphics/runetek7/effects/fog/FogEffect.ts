import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: e.ddj.a
const field_7994 = new Float32Array(3);

// 822 obf: e.ddj.b
// 822 obf: e.ddj
export class FogEffect extends Effect {
    // 822 obf: e._internal_cjr
    override readonly clearInner: () => void;

    // 822 obf: e._cjs
    readonly method_5537: () => void;

    // 822 obf: e._rhc
    readonly method_5613: () => Float32Array;

    // 822 obf: e._rhe
    readonly method_5614: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e._rhg
    readonly method_5615: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 822 obf: e._rhi
    readonly method_5616: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 822 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 822 obf: e.ddj.<init>
    constructor(arg0: {
        // 822 obf: e._bi
        field_7407: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8065: (
            arg0: {
                // 822 obf: e._gej
                field_7412: Float32Array;
                // 822 obf: e._gem
                field_7523: Float32Array;
                // 822 obf: e._gel
                field_7524: number;
                // 822 obf: e._geo
                field_7525: Float32Array;
                // 822 obf: e._gen
                field_7526: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8066: (
            arg0: {
                // 822 obf: e._gej
                field_7412: Float32Array;
                // 822 obf: e._gem
                field_7523: Float32Array;
                // 822 obf: e._gel
                field_7524: number;
                // 822 obf: e._geo
                field_7525: Float32Array;
                // 822 obf: e._gen
                field_7526: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7412: var6,
            field_7524: -1,
            field_7523: var6,
            field_7526: -1,
            field_7525: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7412: var8,
            field_7524: -1,
            field_7523: var8,
            field_7526: -1,
            field_7525: var8
        };
        if (arg0.field_7407 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7429: EffectId.field_7423 });
        const var10: unknown = arg0.field_7407;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5537 = (): void => {};

        this.method_5613 = () => {
            return var7.field_7412;
        };

        this.method_5614 = (arg0: Float32Array, arg1: number): void => {
            method_8065(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5614;
        this.method_5615 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8065(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5616 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7994[0] = arg0[12];
            field_7994[1] = arg0[13];
            field_7994[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7994);
            if (-field_7994[2] > var7.field_7412[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8065 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7412 = arg1;
            } else {
                arg0.field_7523 = new Float32Array(arg0.field_7412);
                arg0.field_7524 = var5;
                arg0.field_7525 = arg1;
                arg0.field_7526 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7412);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7412[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7412[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8066(var7, var5);
            method_8066(var9, var5);
        };

        method_8066 = (arg0, arg1: number) => {
            if (arg0.field_7526 >= arg1) {
                const var1 = (arg1 - arg0.field_7524) / (arg0.field_7526 - arg0.field_7524);
                for (let var2 = 0; var2 < arg0.field_7523.length; var2++) {
                    arg0.field_7412[var2] = arg0.field_7523[var2] + var1 * (arg0.field_7525[var2] - arg0.field_7523[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
