import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: bootstrap.eb.a
const field_4600 = new Float32Array(3);

// 780 obf: bootstrap.eb.b
// 780 obf: bootstrap.eb
export class FogEffect extends Effect {
    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._vjg
    readonly method_576: () => Float32Array;

    // 780 obf: bootstrap._vji
    readonly method_577: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap._vjj
    readonly method_578: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 780 obf: bootstrap._vjk
    readonly method_579: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 780 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap.eb.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7382: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: Float32Array;
                // 780 obf: bootstrap._eko
                field_820: Float32Array;
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: Float32Array;
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7383: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: Float32Array;
                // 780 obf: bootstrap._eko
                field_820: Float32Array;
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: Float32Array;
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_279: var6,
            field_821: -1,
            field_820: var6,
            field_823: -1,
            field_822: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_279: var8,
            field_821: -1,
            field_820: var8,
            field_823: -1,
            field_822: var8
        };
        if (arg0.field_266 === undefined) {
            throw new Error('1490 ');
        }
        super({ field_397: EffectId.field_386 });
        const var10: unknown = arg0.field_266;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_264 = (): void => {};

        this.method_576 = () => {
            return var7.field_279;
        };

        this.method_577 = (arg0: Float32Array, arg1: number): void => {
            method_7382(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_577;
        this.method_578 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7382(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_579 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4600[0] = arg0[12];
            field_4600[1] = arg0[13];
            field_4600[2] = arg0[14];
            mat4.method_38(arg2, field_4600);
            if (-field_4600[2] > var7.field_279[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7382 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_279 = arg1;
            } else {
                arg0.field_820 = new Float32Array(arg0.field_279);
                arg0.field_821 = var5;
                arg0.field_822 = arg1;
                arg0.field_823 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_155(ShaderElement.field_100, var9.field_279);
                arg0.method_155(ShaderElement.field_102, var7.field_279[0]);
                arg0.method_155(ShaderElement.field_101, var7.field_279[1]);
            } else {
                arg0.method_155(ShaderElement.field_100, var8);
                arg0.method_155(ShaderElement.field_102, var6[0]);
                arg0.method_155(ShaderElement.field_101, var6[1]);
            }
        };

        this.method_567 = (arg0: number): void => {
            var5 = arg0;
            method_7383(var7, var5);
            method_7383(var9, var5);
        };

        method_7383 = (arg0, arg1: number) => {
            if (arg0.field_823 >= arg1) {
                const var1 = (arg1 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
                for (let var2 = 0; var2 < arg0.field_820.length; var2++) {
                    arg0.field_279[var2] = arg0.field_820[var2] + var1 * (arg0.field_822[var2] - arg0.field_820[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
