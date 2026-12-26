import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: d.ddj.a
const field_8038 = new Float32Array(3);

// 831 obf: d.ddj.b
// 831 obf: d.ddj
export class FogEffect extends Effect {
    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._rhc
    readonly method_5591: () => Float32Array;

    // 831 obf: d._rhe
    readonly method_5592: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d._rhg
    readonly method_5593: (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number) => void;

    // 831 obf: d._rhi
    readonly method_5594: (arg0: number[], arg1: number, arg2: Float32Array | number[]) => boolean;

    // 831 obf: d.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: d._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: d.ddj.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: unknown;
    }) {
        let var1: (arg0: Float32Array, arg1: number) => void;
        let method_8041: (
            arg0: {
                // 831 obf: d._gej
                field_7457: Float32Array;
                // 831 obf: d._gem
                field_7570: Float32Array;
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: Float32Array;
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: Float32Array,
            arg2: number
        ) => void;
        let method_8042: (
            arg0: {
                // 831 obf: d._gej
                field_7457: Float32Array;
                // 831 obf: d._gem
                field_7570: Float32Array;
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: Float32Array;
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: number
        ) => boolean;

        let var5 = 0;
        const var6 = new Float32Array([1e5, 1e5]);
        const var7 = {
            field_7457: var6,
            field_7571: -1,
            field_7570: var6,
            field_7573: -1,
            field_7572: var6
        };
        const var8 = new Float32Array([0, 0, 0, 1]);
        const var9 = {
            field_7457: var8,
            field_7571: -1,
            field_7570: var8,
            field_7573: -1,
            field_7572: var8
        };
        if (arg0.field_7452 === undefined) {
            throw new Error('2144 ');
        }
        super({ field_7473: EffectId.field_7467 });
        const var10: unknown = arg0.field_7452;

        this.clearInner = (): void => {
            var1(var6, 0);
        };

        this.method_5514 = (): void => {};

        this.method_5591 = () => {
            return var7.field_7457;
        };

        this.method_5592 = (arg0: Float32Array, arg1: number): void => {
            method_8041(var7, new Float32Array(arg0), arg1);
        };
        var1 = this.method_5592;
        this.method_5593 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: number): void => {
            method_8041(
                var9,
                new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0),
                arg1
            );
        };

        this.method_5594 = (arg0: number[], arg1: number, arg2: Float32Array | number[]) => {
            field_8038[0] = arg0[12];
            field_8038[1] = arg0[13];
            field_8038[2] = arg0[14];
            mat4_.multiplyVec3(arg2, field_8038);
            if (-field_8038[2] > var7.field_7457[0] - arg1) {
                return true;
            } else {
                return false;
            }
        };

        method_8041 = (arg0, arg1: Float32Array, arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7457 = arg1;
            } else {
                arg0.field_7570 = new Float32Array(arg0.field_7457);
                arg0.field_7571 = var5;
                arg0.field_7572 = arg1;
                arg0.field_7573 = var5 + arg2;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.uFogColour, var9.field_7457);
                arg0.setUniform(ShaderElement.uFogNear, var7.field_7457[0]);
                arg0.setUniform(ShaderElement.uFogFar, var7.field_7457[1]);
            } else {
                arg0.setUniform(ShaderElement.uFogColour, var8);
                arg0.setUniform(ShaderElement.uFogNear, var6[0]);
                arg0.setUniform(ShaderElement.uFogFar, var6[1]);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8042(var7, var5);
            method_8042(var9, var5);
        };

        method_8042 = (arg0, arg1: number) => {
            if (arg0.field_7573 >= arg1) {
                const var1 = (arg1 - arg0.field_7571) / (arg0.field_7573 - arg0.field_7571);
                for (let var2 = 0; var2 < arg0.field_7570.length; var2++) {
                    arg0.field_7457[var2] = arg0.field_7570[var2] + var1 * (arg0.field_7572[var2] - arg0.field_7570[var2]);
                }
                return true;
            } else {
                return false;
            }
        };
    }
}
