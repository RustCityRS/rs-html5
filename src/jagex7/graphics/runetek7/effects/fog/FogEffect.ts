import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: bootstrap.qt.a
const field_4687 = new Float32Array(3);

// 854 obf: bootstrap.qt.b
// 854 obf: bootstrap.qt
export class FogEffect extends Effect {
    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._xdp
    readonly method_672: () => Float32Array;

    // 854 obf: bootstrap._xdq
    readonly method_673: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap._xdr
    readonly method_674: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 854 obf: bootstrap._xdt
    readonly method_675: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 854 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap.qt.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7622: (
            arg0: {
                // 854 obf: bootstrap._emv
                field_412: Float32Array;
                // 854 obf: bootstrap._emy
                field_575: Float32Array;
                // 854 obf: bootstrap._emw
                field_574: number;
                // 854 obf: bootstrap._enb
                field_576: Float32Array;
                // 854 obf: bootstrap._emz
                field_555: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7623: (
            arg0: {
                // 854 obf: bootstrap._emv
                field_412: Float32Array;
                // 854 obf: bootstrap._emy
                field_575: Float32Array;
                // 854 obf: bootstrap._emw
                field_574: number;
                // 854 obf: bootstrap._enb
                field_576: Float32Array;
                // 854 obf: bootstrap._emz
                field_555: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_412: var6,
            field_574: -1,
            field_575: var6,
            field_555: -1,
            field_576: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_412: var8,
            field_574: -1,
            field_575: var8,
            field_555: -1,
            field_576: var8
        };
        if (arg0.field_261 === undefined) {
            throw new Error('1916 ');
        }
        super({ field_83: EffectId.field_88 });
        const var10: unknown = arg0.field_261;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_131 = (): void => {};

        this.method_672 = () => {
            return var7.field_412;
        };

        this.method_673 = (arg0: Float32Array, arg1: number): void => {
            method_7622(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_673;
        this.method_674 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7622(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_675 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4687[0] = arg0[12];
            field_4687[1] = arg0[13];
            field_4687[2] = arg0[14];
            mat4.method_40(arg2, field_4687);
            if (-field_4687[2] > var7.field_412[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7622 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_412 = arg1;
            } else {
                arg0.field_575 = new Float32Array(arg0.field_412);
                arg0.field_574 = var5;
                arg0.field_576 = arg1;
                arg0.field_555 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_133(ShaderElement.field_138, var9.field_412);
                arg0.method_133(ShaderElement.field_140, var7.field_412[0]);
                arg0.method_133(ShaderElement.field_139, var7.field_412[1]);
            } else {
                arg0.method_133(ShaderElement.field_138, var8);
                arg0.method_133(ShaderElement.field_140, var6[0]);
                arg0.method_133(ShaderElement.field_139, var6[1]);
            }
        };

        this.method_291 = (arg0: number): void => {
            var5 = arg0;
            method_7623(var7, var5);
            method_7623(var9, var5);
        };

        method_7623 = (arg0, arg1: number) => {
            if (arg0.field_555 >= arg1) {
                const var1 = (arg1 - arg0.field_574) / (arg0.field_555 - arg0.field_574);
                for (let var2 = 0; var2 < arg0.field_575.length; var2++) {
                    arg0.field_412[var2] = arg0.field_575[var2] + var1 * (arg0.field_576[var2] - arg0.field_575[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
