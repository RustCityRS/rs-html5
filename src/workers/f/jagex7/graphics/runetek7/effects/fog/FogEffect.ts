import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: f.ddj.a
const field_6250 = new Float32Array(3);

// 858 obf: f.ddj.b
// 858 obf: f.ddj
export class FogEffect extends Effect {
    // 858 obf: f._cjr
    override readonly clearInner: () => void;

    // 858 obf: f._cjs
    readonly method_4332: () => void;

    // 858 obf: f._rhc
    readonly method_4409: () => Float32Array;

    // 858 obf: f._rhe
    readonly method_4410: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f._rhg
    readonly method_4411: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 858 obf: f._rhi
    readonly method_4412: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 858 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 858 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: f.ddj.<init>
    constructor(arg0: {
        // 858 obf: f._bi
        field_5656: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_6767: (
            arg0: {
                // 858 obf: f._gej
                field_5661: Float32Array;
                // 858 obf: f._gem
                field_5777: Float32Array;
                // 858 obf: f._gel
                field_5778: number;
                // 858 obf: f._geo
                field_5779: Float32Array;
                // 858 obf: f._gen
                field_5780: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_6768: (
            arg0: {
                // 858 obf: f._gej
                field_5661: Float32Array;
                // 858 obf: f._gem
                field_5777: Float32Array;
                // 858 obf: f._gel
                field_5778: number;
                // 858 obf: f._geo
                field_5779: Float32Array;
                // 858 obf: f._gen
                field_5780: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_5661: var6,
            field_5778: -1,
            field_5777: var6,
            field_5780: -1,
            field_5779: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_5661: var8,
            field_5778: -1,
            field_5777: var8,
            field_5780: -1,
            field_5779: var8
        };
        if (arg0.field_5656 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_5678: EffectId.field_5672 });
        const var10: unknown = arg0.field_5656;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_4332 = (): void => {};

        this.method_4409 = () => {
            return var7.field_5661;
        };

        this.method_4410 = (arg0: Float32Array, arg1: number): void => {
            method_6767(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_4410;
        this.method_4411 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_6767(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_4412 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_6250[0] = arg0[12];
            field_6250[1] = arg0[13];
            field_6250[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_6250);
            if (-field_6250[2] > var7.field_5661[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_6767 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_5661 = arg1;
            } else {
                arg0.field_5777 = new Float32Array(arg0.field_5661);
                arg0.field_5778 = var5;
                arg0.field_5779 = arg1;
                arg0.field_5780 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_5661);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_5661[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_5661[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_6768(var7, var5);
            method_6768(var9, var5);
        };

        method_6768 = (arg0, arg1: number) => {
            if (arg0.field_5780 >= arg1) {
                const var1 = (arg1 - arg0.field_5778) / (arg0.field_5780 - arg0.field_5778);
                for (let var2 = 0; var2 < arg0.field_5777.length; var2++) {
                    arg0.field_5661[var2] = arg0.field_5777[var2] + var1 * (arg0.field_5779[var2] - arg0.field_5777[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
