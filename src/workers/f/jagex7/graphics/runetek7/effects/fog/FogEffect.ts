import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: f.ftv.a
const field_9546 = new Float32Array(3);

// 831 obf: f.ftv.b
// 831 obf: f.ftv
export class FogEffect extends Effect {
    // 831 obf: f._cjr
    override readonly clearInner: () => void;

    // 831 obf: f._cjs
    readonly method_6548: () => void;

    // 831 obf: f._rhc
    readonly method_6576: () => Float32Array;

    // 831 obf: f._rhe
    readonly method_6577: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f._rhg
    readonly method_6578: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 831 obf: f._rhi
    readonly method_6579: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 831 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: f.ftv.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8163: (
            arg0: {
                // 831 obf: f._gej
                field_8860: Float32Array;
                // 831 obf: f._gem
                field_8921: Float32Array;
                // 831 obf: f._gel
                field_8922: number;
                // 831 obf: f._geo
                field_8923: Float32Array;
                // 831 obf: f._gen
                field_8924: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8164: (
            arg0: {
                // 831 obf: f._gej
                field_8860: Float32Array;
                // 831 obf: f._gem
                field_8921: Float32Array;
                // 831 obf: f._gel
                field_8922: number;
                // 831 obf: f._geo
                field_8923: Float32Array;
                // 831 obf: f._gen
                field_8924: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8860: var6,
            field_8922: -1,
            field_8921: var6,
            field_8924: -1,
            field_8923: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8860: var8,
            field_8922: -1,
            field_8921: var8,
            field_8924: -1,
            field_8923: var8
        };
        if (arg0.field_8768 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8910: EffectId.field_8785 });
        const var10: unknown = arg0.field_8768;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6548 = (): void => {};

        this.method_6576 = () => {
            return var7.field_8860;
        };

        this.method_6577 = (arg0: Float32Array, arg1: number): void => {
            method_8163(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6577;
        this.method_6578 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8163(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6579 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9546[0] = arg0[12];
            field_9546[1] = arg0[13];
            field_9546[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9546);
            if (-field_9546[2] > var7.field_8860[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8163 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8860 = arg1;
            } else {
                arg0.field_8921 = new Float32Array(arg0.field_8860);
                arg0.field_8922 = var5;
                arg0.field_8923 = arg1;
                arg0.field_8924 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8860);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8860[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8860[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8164(var7, var5);
            method_8164(var9, var5);
        };

        method_8164 = (arg0, arg1: number) => {
            if (arg0.field_8924 >= arg1) {
                const var1 = (arg1 - arg0.field_8922) / (arg0.field_8924 - arg0.field_8922);
                for (let var2 = 0; var2 < arg0.field_8921.length; var2++) {
                    arg0.field_8860[var2] = arg0.field_8921[var2] + var1 * (arg0.field_8923[var2] - arg0.field_8921[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
