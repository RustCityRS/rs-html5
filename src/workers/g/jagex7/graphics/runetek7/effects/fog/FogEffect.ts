import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: g.ftv.a
const field_9134 = new Float32Array(3);

// 780 obf: g.ftv.b
// 780 obf: g.ftv
export class FogEffect extends Effect {
    // 780 obf: g._cjr
    override readonly clearInner: () => void;

    // 780 obf: g._cjs
    readonly method_6305: () => void;

    // 780 obf: g._rhc
    readonly method_6333: () => Float32Array;

    // 780 obf: g._rhe
    readonly method_6334: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g._rhg
    readonly method_6335: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 780 obf: g._rhi
    readonly method_6336: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 780 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 780 obf: g.ftv.<init>
    constructor(arg0: {
        // 780 obf: g._bi
        field_8362: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7874: (
            arg0: {
                // 780 obf: g._gej
                field_8454: Float32Array;
                // 780 obf: g._gem
                field_8515: Float32Array;
                // 780 obf: g._gel
                field_8516: number;
                // 780 obf: g._geo
                field_8517: Float32Array;
                // 780 obf: g._gen
                field_8518: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7875: (
            arg0: {
                // 780 obf: g._gej
                field_8454: Float32Array;
                // 780 obf: g._gem
                field_8515: Float32Array;
                // 780 obf: g._gel
                field_8516: number;
                // 780 obf: g._geo
                field_8517: Float32Array;
                // 780 obf: g._gen
                field_8518: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8454: var6,
            field_8516: -1,
            field_8515: var6,
            field_8518: -1,
            field_8517: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8454: var8,
            field_8516: -1,
            field_8515: var8,
            field_8518: -1,
            field_8517: var8
        };
        if (arg0.field_8362 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8504: EffectId.field_8379 });
        const var10: unknown = arg0.field_8362;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6305 = (): void => {};

        this.method_6333 = () => {
            return var7.field_8454;
        };

        this.method_6334 = (arg0: Float32Array, arg1: number): void => {
            method_7874(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6334;
        this.method_6335 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7874(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6336 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9134[0] = arg0[12];
            field_9134[1] = arg0[13];
            field_9134[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9134);
            if (-field_9134[2] > var7.field_8454[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7874 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8454 = arg1;
            } else {
                arg0.field_8515 = new Float32Array(arg0.field_8454);
                arg0.field_8516 = var5;
                arg0.field_8517 = arg1;
                arg0.field_8518 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8454);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8454[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8454[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_7875(var7, var5);
            method_7875(var9, var5);
        };

        method_7875 = (arg0, arg1: number) => {
            if (arg0.field_8518 >= arg1) {
                const var1 = (arg1 - arg0.field_8516) / (arg0.field_8518 - arg0.field_8516);
                for (let var2 = 0; var2 < arg0.field_8515.length; var2++) {
                    arg0.field_8454[var2] = arg0.field_8515[var2] + var1 * (arg0.field_8517[var2] - arg0.field_8515[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
