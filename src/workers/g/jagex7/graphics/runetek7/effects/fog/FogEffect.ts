import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: g.ftv.a
const field_9163 = new Float32Array(3);

// 783 obf: g.ftv.b
// 783 obf: g.ftv
export class FogEffect extends Effect {
    // 783 obf: g._cjr
    override readonly clearInner: () => void;

    // 783 obf: g._cjs
    readonly method_6332: () => void;

    // 783 obf: g._rhc
    readonly method_6360: () => Float32Array;

    // 783 obf: g._rhe
    readonly method_6361: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g._rhg
    readonly method_6362: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 783 obf: g._rhi
    readonly method_6363: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 783 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 783 obf: g.ftv.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7910: (
            arg0: {
                // 783 obf: g._gej
                field_8482: Float32Array;
                // 783 obf: g._gem
                field_8543: Float32Array;
                // 783 obf: g._gel
                field_8544: number;
                // 783 obf: g._geo
                field_8545: Float32Array;
                // 783 obf: g._gen
                field_8546: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7911: (
            arg0: {
                // 783 obf: g._gej
                field_8482: Float32Array;
                // 783 obf: g._gem
                field_8543: Float32Array;
                // 783 obf: g._gel
                field_8544: number;
                // 783 obf: g._geo
                field_8545: Float32Array;
                // 783 obf: g._gen
                field_8546: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8482: var6,
            field_8544: -1,
            field_8543: var6,
            field_8546: -1,
            field_8545: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8482: var8,
            field_8544: -1,
            field_8543: var8,
            field_8546: -1,
            field_8545: var8
        };
        if (arg0.field_8390 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8532: EffectId.field_8407 });
        const var10: unknown = arg0.field_8390;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6332 = (): void => {};

        this.method_6360 = () => {
            return var7.field_8482;
        };

        this.method_6361 = (arg0: Float32Array, arg1: number): void => {
            method_7910(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6361;
        this.method_6362 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7910(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6363 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9163[0] = arg0[12];
            field_9163[1] = arg0[13];
            field_9163[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9163);
            if (-field_9163[2] > var7.field_8482[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7910 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8482 = arg1;
            } else {
                arg0.field_8543 = new Float32Array(arg0.field_8482);
                arg0.field_8544 = var5;
                arg0.field_8545 = arg1;
                arg0.field_8546 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8482);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8482[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8482[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_7911(var7, var5);
            method_7911(var9, var5);
        };

        method_7911 = (arg0, arg1: number) => {
            if (arg0.field_8546 >= arg1) {
                const var1 = (arg1 - arg0.field_8544) / (arg0.field_8546 - arg0.field_8544);
                for (let var2 = 0; var2 < arg0.field_8543.length; var2++) {
                    arg0.field_8482[var2] = arg0.field_8543[var2] + var1 * (arg0.field_8545[var2] - arg0.field_8543[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
