import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: h.ftv.a
const field_9476 = new Float32Array(3);

// 855 obf: h.ftv.b
// 855 obf: h.ftv
export class FogEffect extends Effect {
    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._rhc
    readonly method_6588: () => Float32Array;

    // 855 obf: h._rhe
    readonly method_6589: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h._rhg
    readonly method_6590: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 855 obf: h._rhi
    readonly method_6591: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 855 obf: h.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: h._bfc
    readonly mainLogic: (arg0: number) => void;

    // 855 obf: h.ftv.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8178: (
            arg0: {
                // 855 obf: h._gej
                field_8790: Float32Array;
                // 855 obf: h._gem
                field_8851: Float32Array;
                // 855 obf: h._gel
                field_8852: number;
                // 855 obf: h._geo
                field_8853: Float32Array;
                // 855 obf: h._gen
                field_8854: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8179: (
            arg0: {
                // 855 obf: h._gej
                field_8790: Float32Array;
                // 855 obf: h._gem
                field_8851: Float32Array;
                // 855 obf: h._gel
                field_8852: number;
                // 855 obf: h._geo
                field_8853: Float32Array;
                // 855 obf: h._gen
                field_8854: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8790: var6,
            field_8852: -1,
            field_8851: var6,
            field_8854: -1,
            field_8853: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8790: var8,
            field_8852: -1,
            field_8851: var8,
            field_8854: -1,
            field_8853: var8
        };
        if (arg0.field_8698 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8840: EffectId.field_8715 });
        const var10: unknown = arg0.field_8698;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6560 = (): void => {};

        this.method_6588 = () => {
            return var7.field_8790;
        };

        this.method_6589 = (arg0: Float32Array, arg1: number): void => {
            method_8178(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6589;
        this.method_6590 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8178(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6591 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9476[0] = arg0[12];
            field_9476[1] = arg0[13];
            field_9476[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9476);
            if (-field_9476[2] > var7.field_8790[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8178 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8790 = arg1;
            } else {
                arg0.field_8851 = new Float32Array(arg0.field_8790);
                arg0.field_8852 = var5;
                arg0.field_8853 = arg1;
                arg0.field_8854 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8790);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8790[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8790[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8179(var7, var5);
            method_8179(var9, var5);
        };

        method_8179 = (arg0, arg1: number) => {
            if (arg0.field_8854 >= arg1) {
                const var1 = (arg1 - arg0.field_8852) / (arg0.field_8854 - arg0.field_8852);
                for (let var2 = 0; var2 < arg0.field_8851.length; var2++) {
                    arg0.field_8790[var2] = arg0.field_8851[var2] + var1 * (arg0.field_8853[var2] - arg0.field_8851[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
