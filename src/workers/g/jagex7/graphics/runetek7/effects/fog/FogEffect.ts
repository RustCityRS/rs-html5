import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: g.ftv.a
const field_9503 = new Float32Array(3);

// 822 obf: g.ftv.b
// 822 obf: g.ftv
export class FogEffect extends Effect {
    // 822 obf: g._cjr
    override readonly clearInner: () => void;

    // 822 obf: g._cjs
    readonly method_6571: () => void;

    // 822 obf: g._rhc
    readonly method_6599: () => Float32Array;

    // 822 obf: g._rhe
    readonly method_6600: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g._rhg
    readonly method_6601: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 822 obf: g._rhi
    readonly method_6602: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 822 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 822 obf: g.ftv.<init>
    constructor(arg0: {
        // 822 obf: g._bi
        field_8725: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8187: (
            arg0: {
                // 822 obf: g._gej
                field_8817: Float32Array;
                // 822 obf: g._gem
                field_8878: Float32Array;
                // 822 obf: g._gel
                field_8879: number;
                // 822 obf: g._geo
                field_8880: Float32Array;
                // 822 obf: g._gen
                field_8881: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8188: (
            arg0: {
                // 822 obf: g._gej
                field_8817: Float32Array;
                // 822 obf: g._gem
                field_8878: Float32Array;
                // 822 obf: g._gel
                field_8879: number;
                // 822 obf: g._geo
                field_8880: Float32Array;
                // 822 obf: g._gen
                field_8881: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_8817: var6,
            field_8879: -1,
            field_8878: var6,
            field_8881: -1,
            field_8880: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_8817: var8,
            field_8879: -1,
            field_8878: var8,
            field_8881: -1,
            field_8880: var8
        };
        if (arg0.field_8725 === undefined) {
            throw new Error('2868 ');
        }
        super({ field_8867: EffectId.field_8742 });
        const var10: unknown = arg0.field_8725;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_6571 = (): void => {};

        this.method_6599 = () => {
            return var7.field_8817;
        };

        this.method_6600 = (arg0: Float32Array, arg1: number): void => {
            method_8187(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_6600;
        this.method_6601 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8187(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_6602 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_9503[0] = arg0[12];
            field_9503[1] = arg0[13];
            field_9503[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_9503);
            if (-field_9503[2] > var7.field_8817[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8187 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8817 = arg1;
            } else {
                arg0.field_8878 = new Float32Array(arg0.field_8817);
                arg0.field_8879 = var5;
                arg0.field_8880 = arg1;
                arg0.field_8881 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_8817);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_8817[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_8817[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8188(var7, var5);
            method_8188(var9, var5);
        };

        method_8188 = (arg0, arg1: number) => {
            if (arg0.field_8881 >= arg1) {
                const var1 = (arg1 - arg0.field_8879) / (arg0.field_8881 - arg0.field_8879);
                for (let var2 = 0; var2 < arg0.field_8878.length; var2++) {
                    arg0.field_8817[var2] = arg0.field_8878[var2] + var1 * (arg0.field_8880[var2] - arg0.field_8878[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
