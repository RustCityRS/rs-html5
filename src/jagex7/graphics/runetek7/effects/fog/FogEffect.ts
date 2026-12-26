import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: bootstrap.wl.a
const field_2885 = new Float32Array(3);

// 858 obf: bootstrap.wl.b
// 858 obf: bootstrap.wl
export class FogEffect extends Effect {
    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._xcp
    readonly method_388: () => Float32Array;

    // 858 obf: bootstrap._xcq
    readonly method_389: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap._xcr
    readonly method_390: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 858 obf: bootstrap._xct
    readonly method_391: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 858 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap.wl.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_6327: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: Float32Array;
                // 858 obf: bootstrap._emk
                field_357: Float32Array;
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emm
                field_359: Float32Array;
                // 858 obf: bootstrap._eml
                field_74: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_6328: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: Float32Array;
                // 858 obf: bootstrap._emk
                field_357: Float32Array;
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emm
                field_359: Float32Array;
                // 858 obf: bootstrap._eml
                field_74: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_335: var6,
            field_358: -1,
            field_357: var6,
            field_74: -1,
            field_359: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_335: var8,
            field_358: -1,
            field_357: var8,
            field_74: -1,
            field_359: var8
        };
        if (arg0.field_33 === undefined) {
            throw new Error('1782 ');
        }
        super({ field_339: EffectId.field_344 });
        const var10: unknown = arg0.field_33;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_204 = (): void => {};

        this.method_388 = () => {
            return var7.field_335;
        };

        this.method_389 = (arg0: Float32Array, arg1: number): void => {
            method_6327(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_389;
        this.method_390 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_6327(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_391 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_2885[0] = arg0[12];
            field_2885[1] = arg0[13];
            field_2885[2] = arg0[14];
            mat4.multiplyVec3(arg2, field_2885);
            if (-field_2885[2] > var7.field_335[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_6327 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_335 = arg1;
            } else {
                arg0.field_357 = new Float32Array(arg0.field_335);
                arg0.field_358 = var5;
                arg0.field_359 = arg1;
                arg0.field_74 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_335);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_335[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_335[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_6328(var7, var5);
            method_6328(var9, var5);
        };

        method_6328 = (arg0, arg1: number) => {
            if (arg0.field_74 >= arg1) {
                const var1 = (arg1 - arg0.field_358) / (arg0.field_74 - arg0.field_358);
                for (let var2 = 0; var2 < arg0.field_357.length; var2++) {
                    arg0.field_335[var2] = arg0.field_357[var2] + var1 * (arg0.field_359[var2] - arg0.field_357[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
