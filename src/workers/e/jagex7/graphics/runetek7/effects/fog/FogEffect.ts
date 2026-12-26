import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: e.ddj.a
const field_7767 = new Float32Array(3);

// 789 obf: e.ddj.b
// 789 obf: e.ddj
export class FogEffect extends Effect {
    // 789 obf: e._cjr
    override readonly clearInner: () => void;

    // 789 obf: e._cjs
    readonly method_5384: () => void;

    // 789 obf: e._rhc
    readonly method_5461: () => Float32Array;

    // 789 obf: e._rhe
    readonly method_5462: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e._rhg
    readonly method_5463: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 789 obf: e._rhi
    readonly method_5464: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 789 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 789 obf: e.ddj.<init>
    constructor(arg0: {
        // 789 obf: e._bi
        field_7184: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7888: (
            arg0: {
                // 789 obf: e._gej
                field_7189: Float32Array;
                // 789 obf: e._gem
                field_7305: Float32Array;
                // 789 obf: e._gel
                field_7306: number;
                // 789 obf: e._geo
                field_7307: Float32Array;
                // 789 obf: e._gen
                field_7308: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7889: (
            arg0: {
                // 789 obf: e._gej
                field_7189: Float32Array;
                // 789 obf: e._gem
                field_7305: Float32Array;
                // 789 obf: e._gel
                field_7306: number;
                // 789 obf: e._geo
                field_7307: Float32Array;
                // 789 obf: e._gen
                field_7308: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7189: var6,
            field_7306: -1,
            field_7305: var6,
            field_7308: -1,
            field_7307: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7189: var8,
            field_7306: -1,
            field_7305: var8,
            field_7308: -1,
            field_7307: var8
        };
        if (arg0.field_7184 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7206: EffectId.field_7200 });
        const var10: unknown = arg0.field_7184;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5384 = (): void => {};

        this.method_5461 = () => {
            return var7.field_7189;
        };

        this.method_5462 = (arg0: Float32Array, arg1: number): void => {
            method_7888(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5462;
        this.method_5463 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7888(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5464 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7767[0] = arg0[12];
            field_7767[1] = arg0[13];
            field_7767[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7767);
            if (-field_7767[2] > var7.field_7189[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7888 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7189 = arg1;
            } else {
                arg0.field_7305 = new Float32Array(arg0.field_7189);
                arg0.field_7306 = var5;
                arg0.field_7307 = arg1;
                arg0.field_7308 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7189);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7189[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7189[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_7889(var7, var5);
            method_7889(var9, var5);
        };

        method_7889 = (arg0, arg1: number) => {
            if (arg0.field_7308 >= arg1) {
                const var1 = (arg1 - arg0.field_7306) / (arg0.field_7308 - arg0.field_7306);
                for (let var2 = 0; var2 < arg0.field_7305.length; var2++) {
                    arg0.field_7189[var2] = arg0.field_7305[var2] + var1 * (arg0.field_7307[var2] - arg0.field_7305[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
