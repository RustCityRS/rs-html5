import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: g.ftv.a
const field_9482 = new Float32Array(3);

// 854 obf: g.ftv.b
// 854 obf: g.ftv
export class FogEffect extends Effect {
    // 854 obf: g._cjr
    override readonly clearInner: () => void;

    // 854 obf: g._cjs
    readonly method_6555: () => void;

    // 854 obf: g._rhc
    readonly method_6583: () => Float32Array;

    // 854 obf: g._rhe
    readonly method_6584: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g._rhg
    readonly method_6585: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 854 obf: g._rhi
    readonly method_6586: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 854 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 854 obf: g.ftv.<init>
    constructor(arg0: {
        // 854 obf: g._bi
        field_8704: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8177: (
            arg0: {
                // 854 obf: g._gej
                field_8796: Float32Array;
                // 854 obf: g._gem
                field_8857: Float32Array;
                // 854 obf: g._gel
                field_8858: number;
                // 854 obf: g._geo
                field_8859: Float32Array;
                // 854 obf: g._gen
                field_8860: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8178: (
            arg0: {
                // 854 obf: g._gej
                field_8796: Float32Array;
                // 854 obf: g._gem
                field_8857: Float32Array;
                // 854 obf: g._gel
                field_8858: number;
                // 854 obf: g._geo
                field_8859: Float32Array;
                // 854 obf: g._gen
                field_8860: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8796: var6,
            field_8858: -1,
            field_8857: var6,
            field_8860: -1,
            field_8859: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8796: var8,
            field_8858: -1,
            field_8857: var8,
            field_8860: -1,
            field_8859: var8
        };
        if (arg0.field_8704 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8846: EffectId.field_8721 });
        const var10: unknown = arg0.field_8704;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6555 = (): void => {};

        this.method_6583 = () => {
            return var7.field_8796;
        };

        this.method_6584 = (arg0: Float32Array, arg1: number): void => {
            method_8177(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6584;
        this.method_6585 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8177(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6586 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9482[0] = arg0[12];
            field_9482[1] = arg0[13];
            field_9482[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9482);
            if (-field_9482[2] > var7.field_8796[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8177 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8796 = arg1;
            } else {
                arg0.field_8857 = new Float32Array(arg0.field_8796);
                arg0.field_8858 = var5;
                arg0.field_8859 = arg1;
                arg0.field_8860 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8796);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8796[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8796[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8178(var7, var5);
            method_8178(var9, var5);
        };

        method_8178 = (arg0, arg1: number) => {
            if (arg0.field_8860 >= arg1) {
                const var1 = (arg1 - arg0.field_8858) / (arg0.field_8860 - arg0.field_8858);
                for (let var2 = 0; var2 < arg0.field_8857.length; var2++) {
                    arg0.field_8796[var2] = arg0.field_8857[var2] + var1 * (arg0.field_8859[var2] - arg0.field_8857[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
