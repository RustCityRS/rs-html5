import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: bootstrap.bgd.a
const field_4548 = new Float32Array(3);

// 822 obf: bootstrap.bgd.b
// 822 obf: bootstrap.bgd
export class FogEffect extends Effect {
    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._wok
    readonly method_506: () => Float32Array;

    // 822 obf: bootstrap._wol
    readonly method_507: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap._wom
    readonly method_508: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 822 obf: bootstrap._woo
    readonly method_509: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 822 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap.bgd.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7637: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: Float32Array;
                // 822 obf: bootstrap._epd
                field_599: Float32Array;
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: Float32Array;
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7638: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: Float32Array;
                // 822 obf: bootstrap._epd
                field_599: Float32Array;
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: Float32Array;
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_494: var6,
            field_509: -1,
            field_599: var6,
            field_510: -1,
            field_600: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_494: var8,
            field_509: -1,
            field_599: var8,
            field_510: -1,
            field_600: var8
        };
        if (arg0.field_236 === undefined) {
            throw new Error('1636 ');
        }
        super({ field_477: EffectId.field_385 });
        const var10: unknown = arg0.field_236;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_292 = (): void => {};

        this.method_506 = () => {
            return var7.field_494;
        };

        this.method_507 = (arg0: Float32Array, arg1: number): void => {
            method_7637(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_507;
        this.method_508 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7637(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_509 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4548[0] = arg0[12];
            field_4548[1] = arg0[13];
            field_4548[2] = arg0[14];
            mat4.method_243(arg2, field_4548);
            if (-field_4548[2] > var7.field_494[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7637 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_494 = arg1;
            } else {
                arg0.field_599 = new Float32Array(arg0.field_494);
                arg0.field_509 = var5;
                arg0.field_600 = arg1;
                arg0.field_510 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_197(ShaderElement.field_280, var9.field_494);
                arg0.method_197(ShaderElement.field_282, var7.field_494[0]);
                arg0.method_197(ShaderElement.field_281, var7.field_494[1]);
            } else {
                arg0.method_197(ShaderElement.field_280, var8);
                arg0.method_197(ShaderElement.field_282, var6[0]);
                arg0.method_197(ShaderElement.field_281, var6[1]);
            }
        };

        this.method_196 = (arg0: number): void => {
            var5 = arg0;
            method_7638(var7, var5);
            method_7638(var9, var5);
        };

        method_7638 = (arg0, arg1: number) => {
            if (arg0.field_510 >= arg1) {
                const var1 = (arg1 - arg0.field_509) / (arg0.field_510 - arg0.field_509);
                for (let var2 = 0; var2 < arg0.field_599.length; var2++) {
                    arg0.field_494[var2] = arg0.field_599[var2] + var1 * (arg0.field_600[var2] - arg0.field_599[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
