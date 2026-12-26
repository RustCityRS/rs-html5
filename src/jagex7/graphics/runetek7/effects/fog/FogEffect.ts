import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: bootstrap.bvh.a
const field_4598 = new Float32Array(3);

// 789 obf: bootstrap.bvh.b
// 789 obf: bootstrap.bvh
export class FogEffect extends Effect {
    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._vyb
    readonly method_622: () => Float32Array;

    // 789 obf: bootstrap._vyc
    readonly method_623: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap._vye
    readonly method_624: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 789 obf: bootstrap._vyg
    readonly method_625: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 789 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap.bvh.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_7460: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: Float32Array;
                // 789 obf: bootstrap._emh
                field_709: Float32Array;
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emk
                field_711: Float32Array;
                // 789 obf: bootstrap._emi
                field_712: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_7461: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: Float32Array;
                // 789 obf: bootstrap._emh
                field_709: Float32Array;
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emk
                field_711: Float32Array;
                // 789 obf: bootstrap._emi
                field_712: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_698: var6,
            field_710: -1,
            field_709: var6,
            field_712: -1,
            field_711: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_698: var8,
            field_710: -1,
            field_709: var8,
            field_712: -1,
            field_711: var8
        };
        if (arg0.field_259 === undefined) {
            throw new Error('1316 ');
        }
        super({ field_628: EffectId.field_543 });
        const var10: unknown = arg0.field_259;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_515 = (): void => {};

        this.method_622 = () => {
            return var7.field_698;
        };

        this.method_623 = (arg0: Float32Array, arg1: number): void => {
            method_7460(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_623;
        this.method_624 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_7460(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_625 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_4598[0] = arg0[12];
            field_4598[1] = arg0[13];
            field_4598[2] = arg0[14];
            mat4.method_414(arg2, field_4598);
            if (-field_4598[2] > var7.field_698[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_7460 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_698 = arg1;
            } else {
                arg0.field_709 = new Float32Array(arg0.field_698);
                arg0.field_710 = var5;
                arg0.field_711 = arg1;
                arg0.field_712 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_494(ShaderElement.field_377, var9.field_698);
                arg0.method_494(ShaderElement.field_379, var7.field_698[0]);
                arg0.method_494(ShaderElement.field_378, var7.field_698[1]);
            } else {
                arg0.method_494(ShaderElement.field_377, var8);
                arg0.method_494(ShaderElement.field_379, var6[0]);
                arg0.method_494(ShaderElement.field_378, var6[1]);
            }
        };

        this.method_142 = (arg0: number): void => {
            var5 = arg0;
            method_7461(var7, var5);
            method_7461(var9, var5);
        };

        method_7461 = (arg0, arg1: number) => {
            if (arg0.field_712 >= arg1) {
                const var1 = (arg1 - arg0.field_710) / (arg0.field_712 - arg0.field_710);
                for (let var2 = 0; var2 < arg0.field_709.length; var2++) {
                    arg0.field_698[var2] = arg0.field_709[var2] + var1 * (arg0.field_711[var2] - arg0.field_709[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
