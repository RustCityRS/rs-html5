import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: bootstrap.bxi.a
const field_4703 = new Float32Array(3);

// 831 obf: bootstrap.bxi.b
// 831 obf: bootstrap.bxi
export class FogEffect extends Effect {
    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._wzm
    readonly method_495: () => Float32Array;

    // 831 obf: bootstrap._wzn
    readonly method_496: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap._wzp
    readonly method_497: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 831 obf: bootstrap._wzq
    readonly method_498: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 831 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap.bxi.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7562: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: Float32Array;
                // 831 obf: bootstrap._epo
                field_1098: Float32Array;
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: Float32Array;
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7563: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: Float32Array;
                // 831 obf: bootstrap._epo
                field_1098: Float32Array;
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: Float32Array;
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_1014: var6,
            field_1099: -1,
            field_1098: var6,
            field_1101: -1,
            field_1100: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_1014: var8,
            field_1099: -1,
            field_1098: var8,
            field_1101: -1,
            field_1100: var8
        };
        if (arg0.field_936 === undefined) {
            throw new Error('899 ');
        }
        super({ field_934: EffectId.field_646 });
        const var10: unknown = arg0.field_936;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_363 = (): void => {};

        this.method_495 = () => {
            return var7.field_1014;
        };

        this.method_496 = (arg0: Float32Array, arg1: number): void => {
            method_7562(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_496;
        this.method_497 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7562(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_498 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4703[0] = arg0[12];
            field_4703[1] = arg0[13];
            field_4703[2] = arg0[14];
            mat4.method_368(arg2, field_4703);
            if (-field_4703[2] > var7.field_1014[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7562 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_1014 = arg1;
            } else {
                arg0.field_1098 = new Float32Array(arg0.field_1014);
                arg0.field_1099 = var5;
                arg0.field_1100 = arg1;
                arg0.field_1101 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_364(ShaderElement.field_745, var9.field_1014);
                arg0.method_364(ShaderElement.field_747, var7.field_1014[0]);
                arg0.method_364(ShaderElement.field_746, var7.field_1014[1]);
            } else {
                arg0.method_364(ShaderElement.field_745, var8);
                arg0.method_364(ShaderElement.field_747, var6[0]);
                arg0.method_364(ShaderElement.field_746, var6[1]);
            }
        };

        this.method_434 = (arg0: number): void => {
            var5 = arg0;
            method_7563(var7, var5);
            method_7563(var9, var5);
        };

        method_7563 = (arg0, arg1: number) => {
            if (arg0.field_1101 >= arg1) {
                const var1 = (arg1 - arg0.field_1099) / (arg0.field_1101 - arg0.field_1099);
                for (let var2 = 0; var2 < arg0.field_1098.length; var2++) {
                    arg0.field_1014[var2] = arg0.field_1098[var2] + var1 * (arg0.field_1100[var2] - arg0.field_1098[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
