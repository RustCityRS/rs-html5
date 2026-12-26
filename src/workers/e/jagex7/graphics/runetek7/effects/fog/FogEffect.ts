import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: e.ddj.a
const field_7630 = new Float32Array(3);

// 780 obf: e.ddj.b
// 780 obf: e.ddj
export class FogEffect extends Effect {
    // 780 obf: e._cjr
    override readonly clearInner: () => void;

    // 780 obf: e._cjs
    readonly method_5272: () => void;

    // 780 obf: e._rhc
    readonly method_5348: () => Float32Array;

    // 780 obf: e._rhe
    readonly method_5349: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e._rhg
    readonly method_5350: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 780 obf: e._rhi
    readonly method_5351: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 780 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 780 obf: e.ddj.<init>
    constructor(arg0: {
        // 780 obf: e._bi
        field_7040: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7752: (
            arg0: {
                // 780 obf: e._gej
                field_7045: Float32Array;
                // 780 obf: e._gem
                field_7160: Float32Array;
                // 780 obf: e._gel
                field_7161: number;
                // 780 obf: e._geo
                field_7162: Float32Array;
                // 780 obf: e._gen
                field_7163: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7753: (
            arg0: {
                // 780 obf: e._gej
                field_7045: Float32Array;
                // 780 obf: e._gem
                field_7160: Float32Array;
                // 780 obf: e._gel
                field_7161: number;
                // 780 obf: e._geo
                field_7162: Float32Array;
                // 780 obf: e._gen
                field_7163: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7045: var6,
            field_7161: -1,
            field_7160: var6,
            field_7163: -1,
            field_7162: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7045: var8,
            field_7161: -1,
            field_7160: var8,
            field_7163: -1,
            field_7162: var8
        };
        if (arg0.field_7040 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7062: EffectId.field_7056 });
        const var10: unknown = arg0.field_7040;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5272 = (): void => {};

        this.method_5348 = () => {
            return var7.field_7045;
        };

        this.method_5349 = (arg0: Float32Array, arg1: number): void => {
            method_7752(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5349;
        this.method_5350 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7752(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5351 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7630[0] = arg0[12];
            field_7630[1] = arg0[13];
            field_7630[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7630);
            if (-field_7630[2] > var7.field_7045[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7752 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7045 = arg1;
            } else {
                arg0.field_7160 = new Float32Array(arg0.field_7045);
                arg0.field_7161 = var5;
                arg0.field_7162 = arg1;
                arg0.field_7163 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7045);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7045[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7045[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_7753(var7, var5);
            method_7753(var9, var5);
        };

        method_7753 = (arg0, arg1: number) => {
            if (arg0.field_7163 >= arg1) {
                const var1 = (arg1 - arg0.field_7161) / (arg0.field_7163 - arg0.field_7161);
                for (let var2 = 0; var2 < arg0.field_7160.length; var2++) {
                    arg0.field_7045[var2] = arg0.field_7160[var2] + var1 * (arg0.field_7162[var2] - arg0.field_7160[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
