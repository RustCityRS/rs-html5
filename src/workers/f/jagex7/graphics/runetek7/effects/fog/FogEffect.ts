import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: f.ddj.a
const field_7974 = new Float32Array(3);

// 854 obf: f.ddj.b
// 854 obf: f.ddj
export class FogEffect extends Effect {
    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._rhc
    readonly method_5601: () => Float32Array;

    // 854 obf: f._rhe
    readonly method_5602: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f._rhg
    readonly method_5603: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 854 obf: f._rhi
    readonly method_5604: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 854 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 854 obf: f.ddj.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8055: (
            arg0: {
                // 854 obf: f._gej
                field_7389: Float32Array;
                // 854 obf: f._gem
                field_7502: Float32Array;
                // 854 obf: f._gel
                field_7503: number;
                // 854 obf: f._geo
                field_7504: Float32Array;
                // 854 obf: f._gen
                field_7505: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8056: (
            arg0: {
                // 854 obf: f._gej
                field_7389: Float32Array;
                // 854 obf: f._gem
                field_7502: Float32Array;
                // 854 obf: f._gel
                field_7503: number;
                // 854 obf: f._geo
                field_7504: Float32Array;
                // 854 obf: f._gen
                field_7505: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7389: var6,
            field_7503: -1,
            field_7502: var6,
            field_7505: -1,
            field_7504: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7389: var8,
            field_7503: -1,
            field_7502: var8,
            field_7505: -1,
            field_7504: var8
        };
        if (arg0.field_7384 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7406: EffectId.field_7400 });
        const var10: unknown = arg0.field_7384;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5524 = (): void => {};

        this.method_5601 = () => {
            return var7.field_7389;
        };

        this.method_5602 = (arg0: Float32Array, arg1: number): void => {
            method_8055(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5602;
        this.method_5603 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8055(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5604 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7974[0] = arg0[12];
            field_7974[1] = arg0[13];
            field_7974[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7974);
            if (-field_7974[2] > var7.field_7389[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8055 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7389 = arg1;
            } else {
                arg0.field_7502 = new Float32Array(arg0.field_7389);
                arg0.field_7503 = var5;
                arg0.field_7504 = arg1;
                arg0.field_7505 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7389);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7389[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7389[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8056(var7, var5);
            method_8056(var9, var5);
        };

        method_8056 = (arg0, arg1: number) => {
            if (arg0.field_7505 >= arg1) {
                const var1 = (arg1 - arg0.field_7503) / (arg0.field_7505 - arg0.field_7503);
                for (let var2 = 0; var2 < arg0.field_7502.length; var2++) {
                    arg0.field_7389[var2] = arg0.field_7502[var2] + var1 * (arg0.field_7504[var2] - arg0.field_7502[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
