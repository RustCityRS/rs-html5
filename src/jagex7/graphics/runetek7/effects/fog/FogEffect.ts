import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: bootstrap.za.a
const field_4737 = new Float32Array(3);

// 783 obf: bootstrap.za.b
// 783 obf: bootstrap.za
export class FogEffect extends Effect {
    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._vkm
    readonly method_1021: () => Float32Array;

    // 783 obf: bootstrap._vkn
    readonly method_1022: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap._vko
    readonly method_1023: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 783 obf: bootstrap._vkp
    readonly method_1024: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 783 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: bootstrap._rq
    readonly method_698: (arg0: number) => void;

    // 783 obf: bootstrap.za.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7474: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: Float32Array;
                // 783 obf: bootstrap._ejw
                field_964: Float32Array;
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejz
                field_965: Float32Array;
                // 783 obf: bootstrap._ejx
                field_962: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7475: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: Float32Array;
                // 783 obf: bootstrap._ejw
                field_964: Float32Array;
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejz
                field_965: Float32Array;
                // 783 obf: bootstrap._ejx
                field_962: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_841: var6,
            field_963: -1,
            field_964: var6,
            field_962: -1,
            field_965: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_841: var8,
            field_963: -1,
            field_964: var8,
            field_962: -1,
            field_965: var8
        };
        if (arg0.field_159 === undefined) {
            throw new Error('1775 ');
        }
        super({ field_916: EffectId.field_371 });
        const var10: unknown = arg0.field_159;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_722 = (): void => {};

        this.method_1021 = () => {
            return var7.field_841;
        };

        this.method_1022 = (arg0: Float32Array, arg1: number): void => {
            method_7474(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_1022;
        this.method_1023 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7474(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_1024 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4737[0] = arg0[12];
            field_4737[1] = arg0[13];
            field_4737[2] = arg0[14];
            mat4.method_594(arg2, field_4737);
            if (-field_4737[2] > var7.field_841[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7474 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_841 = arg1;
            } else {
                arg0.field_964 = new Float32Array(arg0.field_841);
                arg0.field_963 = var5;
                arg0.field_965 = arg1;
                arg0.field_962 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_664(ShaderElement.field_266, var9.field_841);
                arg0.method_664(ShaderElement.field_268, var7.field_841[0]);
                arg0.method_664(ShaderElement.field_267, var7.field_841[1]);
            } else {
                arg0.method_664(ShaderElement.field_266, var8);
                arg0.method_664(ShaderElement.field_268, var6[0]);
                arg0.method_664(ShaderElement.field_267, var6[1]);
            }
        };

        this.method_698 = (arg0: number): void => {
            var5 = arg0;
            method_7475(var7, var5);
            method_7475(var9, var5);
        };

        method_7475 = (arg0, arg1: number) => {
            if (arg0.field_962 >= arg1) {
                const var1 = (arg1 - arg0.field_963) / (arg0.field_962 - arg0.field_963);
                for (let var2 = 0; var2 < arg0.field_964.length; var2++) {
                    arg0.field_841[var2] = arg0.field_964[var2] + var1 * (arg0.field_965[var2] - arg0.field_964[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
