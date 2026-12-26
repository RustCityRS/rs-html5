import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: f.ftv.a
const field_9274 = new Float32Array(3);

// 789 obf: f.ftv.b
// 789 obf: f.ftv
export class FogEffect extends Effect {
    // 789 obf: f._cjr
    override readonly clearInner: () => void;

    // 789 obf: f._cjs
    readonly method_6416: () => void;

    // 789 obf: f._rhc
    readonly method_6444: () => Float32Array;

    // 789 obf: f._rhe
    readonly method_6445: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f._rhg
    readonly method_6446: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 789 obf: f._rhi
    readonly method_6447: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 789 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 789 obf: f.ftv.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8010: (
            arg0: {
                // 789 obf: f._gej
                field_8590: Float32Array;
                // 789 obf: f._gem
                field_8651: Float32Array;
                // 789 obf: f._gel
                field_8652: number;
                // 789 obf: f._geo
                field_8653: Float32Array;
                // 789 obf: f._gen
                field_8654: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8011: (
            arg0: {
                // 789 obf: f._gej
                field_8590: Float32Array;
                // 789 obf: f._gem
                field_8651: Float32Array;
                // 789 obf: f._gel
                field_8652: number;
                // 789 obf: f._geo
                field_8653: Float32Array;
                // 789 obf: f._gen
                field_8654: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8590: var6,
            field_8652: -1,
            field_8651: var6,
            field_8654: -1,
            field_8653: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8590: var8,
            field_8652: -1,
            field_8651: var8,
            field_8654: -1,
            field_8653: var8
        };
        if (arg0.field_8498 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8640: EffectId.field_8515 });
        const var10: unknown = arg0.field_8498;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6416 = (): void => {};

        this.method_6444 = () => {
            return var7.field_8590;
        };

        this.method_6445 = (arg0: Float32Array, arg1: number): void => {
            method_8010(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6445;
        this.method_6446 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8010(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6447 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9274[0] = arg0[12];
            field_9274[1] = arg0[13];
            field_9274[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9274);
            if (-field_9274[2] > var7.field_8590[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8010 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8590 = arg1;
            } else {
                arg0.field_8651 = new Float32Array(arg0.field_8590);
                arg0.field_8652 = var5;
                arg0.field_8653 = arg1;
                arg0.field_8654 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8590);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8590[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8590[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8011(var7, var5);
            method_8011(var9, var5);
        };

        method_8011 = (arg0, arg1: number) => {
            if (arg0.field_8654 >= arg1) {
                const var1 = (arg1 - arg0.field_8652) / (arg0.field_8654 - arg0.field_8652);
                for (let var2 = 0; var2 < arg0.field_8651.length; var2++) {
                    arg0.field_8590[var2] = arg0.field_8651[var2] + var1 * (arg0.field_8653[var2] - arg0.field_8651[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
