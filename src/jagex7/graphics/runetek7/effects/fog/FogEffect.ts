import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: bootstrap.rq.a
const field_4659 = new Float32Array(3);

// 855 obf: bootstrap.rq.b
// 855 obf: bootstrap.rq
export class FogEffect extends Effect {
    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._xdk
    readonly method_570: () => Float32Array;

    // 855 obf: bootstrap._xdm
    readonly method_571: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap._xdn
    readonly method_572: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 855 obf: bootstrap._xdp
    readonly method_573: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap.rq.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7611: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: Float32Array;
                // 855 obf: bootstrap._elv
                field_806: Float32Array;
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: Float32Array;
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7612: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: Float32Array;
                // 855 obf: bootstrap._elv
                field_806: Float32Array;
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: Float32Array;
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_737: var6,
            field_807: -1,
            field_806: var6,
            field_809: -1,
            field_808: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_737: var8,
            field_807: -1,
            field_806: var8,
            field_809: -1,
            field_808: var8
        };
        if (arg0.field_129 === undefined) {
            throw new Error('1707 ');
        }
        super({ field_662: EffectId.field_743 });
        const var10: unknown = arg0.field_129;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_441 = (): void => {};

        this.method_570 = () => {
            return var7.field_737;
        };

        this.method_571 = (arg0: Float32Array, arg1: number): void => {
            method_7611(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_571;
        this.method_572 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7611(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_573 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4659[0] = arg0[12];
            field_4659[1] = arg0[13];
            field_4659[2] = arg0[14];
            mat4.method_322(arg2, field_4659);
            if (-field_4659[2] > var7.field_737[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7611 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_737 = arg1;
            } else {
                arg0.field_806 = new Float32Array(arg0.field_737);
                arg0.field_807 = var5;
                arg0.field_808 = arg1;
                arg0.field_809 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_413(ShaderElement.field_208, var9.field_737);
                arg0.method_413(ShaderElement.field_210, var7.field_737[0]);
                arg0.method_413(ShaderElement.field_209, var7.field_737[1]);
            } else {
                arg0.method_413(ShaderElement.field_208, var8);
                arg0.method_413(ShaderElement.field_210, var6[0]);
                arg0.method_413(ShaderElement.field_209, var6[1]);
            }
        };

        this.method_124 = (arg0: number): void => {
            var5 = arg0;
            method_7612(var7, var5);
            method_7612(var9, var5);
        };

        method_7612 = (arg0, arg1: number) => {
            if (arg0.field_809 >= arg1) {
                const var1 = (arg1 - arg0.field_807) / (arg0.field_809 - arg0.field_807);
                for (let var2 = 0; var2 < arg0.field_806.length; var2++) {
                    arg0.field_737[var2] = arg0.field_806[var2] + var1 * (arg0.field_808[var2] - arg0.field_806[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
