import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: g.ftv.a
const field_7760 = new Float32Array(3);

// 858 obf: g.ftv.b
// 858 obf: g.ftv
export class FogEffect extends Effect {
    // 858 obf: g._cjr
    override readonly clearInner: () => void;

    // 858 obf: g._cjs
    readonly method_5372: () => void;

    // 858 obf: g._rhc
    readonly method_5400: () => Float32Array;

    // 858 obf: g._rhe
    readonly method_5401: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g._rhg
    readonly method_5402: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 858 obf: g._rhi
    readonly method_5403: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 858 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 858 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: g.ftv.<init>
    constructor(arg0: {
        // 858 obf: g._bi
        field_6982: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_6889: (
            arg0: {
                // 858 obf: g._gej
                field_7074: Float32Array;
                // 858 obf: g._gem
                field_7135: Float32Array;
                // 858 obf: g._gel
                field_7136: number;
                // 858 obf: g._geo
                field_7137: Float32Array;
                // 858 obf: g._gen
                field_7138: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_6890: (
            arg0: {
                // 858 obf: g._gej
                field_7074: Float32Array;
                // 858 obf: g._gem
                field_7135: Float32Array;
                // 858 obf: g._gel
                field_7136: number;
                // 858 obf: g._geo
                field_7137: Float32Array;
                // 858 obf: g._gen
                field_7138: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7074: var6,
            field_7136: -1,
            field_7135: var6,
            field_7138: -1,
            field_7137: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7074: var8,
            field_7136: -1,
            field_7135: var8,
            field_7138: -1,
            field_7137: var8
        };
        if (arg0.field_6982 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_7124: EffectId.field_6999 });
        const var10: unknown = arg0.field_6982;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5372 = (): void => {};

        this.method_5400 = () => {
            return var7.field_7074;
        };

        this.method_5401 = (arg0: Float32Array, arg1: number): void => {
            method_6889(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5401;
        this.method_5402 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_6889(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5403 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7760[0] = arg0[12];
            field_7760[1] = arg0[13];
            field_7760[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7760);
            if (-field_7760[2] > var7.field_7074[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_6889 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7074 = arg1;
            } else {
                arg0.field_7135 = new Float32Array(arg0.field_7074);
                arg0.field_7136 = var5;
                arg0.field_7137 = arg1;
                arg0.field_7138 = var5 + arg2;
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
            method_6890(var7, var5);
            method_6890(var9, var5);
        };

        method_6890 = (arg0, arg1: number) => {
            if (arg0.field_7138 >= arg1) {
                const var1 = (arg1 - arg0.field_7136) / (arg0.field_7138 - arg0.field_7136);
                for (let var2 = 0; var2 < arg0.field_7135.length; var2++) {
                    arg0.field_7074[var2] = arg0.field_7135[var2] + var1 * (arg0.field_7137[var2] - arg0.field_7135[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
