import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: f.ddj.a
const field_7966 = new Float32Array(3);

// 855 obf: f.ddj.b
// 855 obf: f.ddj
export class FogEffect extends Effect {
    // 855 obf: f._cjr
    override readonly clearInner: () => void;

    // 855 obf: f._cjs
    readonly method_5533: () => void;

    // 855 obf: f._rhc
    readonly method_5609: () => Float32Array;

    // 855 obf: f._rhe
    readonly method_5610: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f._rhg
    readonly method_5611: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 855 obf: f._rhi
    readonly method_5612: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 855 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 855 obf: f.ddj.<init>
    constructor(arg0: {
        // 855 obf: f._bi
        field_7374: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8056: (
            arg0: {
                // 855 obf: f._gej
                field_7379: Float32Array;
                // 855 obf: f._gem
                field_7495: Float32Array;
                // 855 obf: f._gel
                field_7496: number;
                // 855 obf: f._geo
                field_7497: Float32Array;
                // 855 obf: f._gen
                field_7498: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8057: (
            arg0: {
                // 855 obf: f._gej
                field_7379: Float32Array;
                // 855 obf: f._gem
                field_7495: Float32Array;
                // 855 obf: f._gel
                field_7496: number;
                // 855 obf: f._geo
                field_7497: Float32Array;
                // 855 obf: f._gen
                field_7498: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7379: var6,
            field_7496: -1,
            field_7495: var6,
            field_7498: -1,
            field_7497: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7379: var8,
            field_7496: -1,
            field_7495: var8,
            field_7498: -1,
            field_7497: var8
        };
        if (arg0.field_7374 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7396: EffectId.field_7390 });
        const var10: unknown = arg0.field_7374;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5533 = (): void => {};

        this.method_5609 = () => {
            return var7.field_7379;
        };

        this.method_5610 = (arg0: Float32Array, arg1: number): void => {
            method_8056(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5610;
        this.method_5611 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8056(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5612 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_7966[0] = arg0[12];
            field_7966[1] = arg0[13];
            field_7966[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_7966);
            if (-field_7966[2] > var7.field_7379[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8056 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7379 = arg1;
            } else {
                arg0.field_7495 = new Float32Array(arg0.field_7379);
                arg0.field_7496 = var5;
                arg0.field_7497 = arg1;
                arg0.field_7498 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7379);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7379[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7379[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8057(var7, var5);
            method_8057(var9, var5);
        };

        method_8057 = (arg0, arg1: number) => {
            if (arg0.field_7498 >= arg1) {
                const var1 = (arg1 - arg0.field_7496) / (arg0.field_7498 - arg0.field_7496);
                for (let var2 = 0; var2 < arg0.field_7495.length; var2++) {
                    arg0.field_7379[var2] = arg0.field_7495[var2] + var1 * (arg0.field_7497[var2] - arg0.field_7495[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
