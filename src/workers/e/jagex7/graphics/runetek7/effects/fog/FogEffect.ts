import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: e.ddj.a
const field_7658 = new Float32Array(3);

// 783 obf: e.ddj.b
// 783 obf: e.ddj
export class FogEffect extends Effect {
    // 783 obf: e._cjr
    override readonly clearInner: () => void;

    // 783 obf: e._cjs
    readonly method_5302: () => void;

    // 783 obf: e._rhc
    readonly method_5377: () => Float32Array;

    // 783 obf: e._rhe
    readonly method_5378: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e._rhg
    readonly method_5379: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 783 obf: e._rhi
    readonly method_5380: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 783 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 783 obf: e.ddj.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7788: (
            arg0: {
                // 783 obf: e._gej
                field_7074: Float32Array;
                // 783 obf: e._gem
                field_7190: Float32Array;
                // 783 obf: e._gel
                field_7191: number;
                // 783 obf: e._geo
                field_7192: Float32Array;
                // 783 obf: e._gen
                field_7193: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7789: (
            arg0: {
                // 783 obf: e._gej
                field_7074: Float32Array;
                // 783 obf: e._gem
                field_7190: Float32Array;
                // 783 obf: e._gel
                field_7191: number;
                // 783 obf: e._geo
                field_7192: Float32Array;
                // 783 obf: e._gen
                field_7193: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7074: var6,
            field_7191: -1,
            field_7190: var6,
            field_7193: -1,
            field_7192: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7074: var8,
            field_7191: -1,
            field_7190: var8,
            field_7193: -1,
            field_7192: var8
        };
        if (arg0.field_7069 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7091: EffectId.field_7085 });
        const var10: unknown = arg0.field_7069;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5302 = (): void => {};

        this.method_5377 = () => {
            return var7.field_7074;
        };

        this.method_5378 = (arg0: Float32Array, arg1: number): void => {
            method_7788(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5378;
        this.method_5379 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7788(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5380 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7658[0] = arg0[12];
            field_7658[1] = arg0[13];
            field_7658[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7658);
            if (-field_7658[2] > var7.field_7074[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7788 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7074 = arg1;
            } else {
                arg0.field_7190 = new Float32Array(arg0.field_7074);
                arg0.field_7191 = var5;
                arg0.field_7192 = arg1;
                arg0.field_7193 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7074);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7074[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7074[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_7789(var7, var5);
            method_7789(var9, var5);
        };

        method_7789 = (arg0, arg1: number) => {
            if (arg0.field_7193 >= arg1) {
                const var1 = (arg1 - arg0.field_7191) / (arg0.field_7193 - arg0.field_7191);
                for (let var2 = 0; var2 < arg0.field_7190.length; var2++) {
                    arg0.field_7074[var2] = arg0.field_7190[var2] + var1 * (arg0.field_7192[var2] - arg0.field_7190[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
