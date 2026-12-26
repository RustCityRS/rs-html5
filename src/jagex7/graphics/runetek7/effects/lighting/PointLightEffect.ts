import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: bootstrap.bgq.a
// 789 obf: bootstrap.bgq
export class PointLightEffect extends Effect {
    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._jat
    readonly method_629: () => { method_626: () => number; getRecents: () => unknown[] } | undefined;

    // 789 obf: bootstrap._jau
    readonly method_630: () => unknown;

    // 789 obf: bootstrap._jaw
    readonly method_631: (arg0: {
        // 789 obf: bootstrap._njq
        method_626: () => number;

        // 789 obf: bootstrap._dvo
        getRecents: () => { getWorldPosition: () => unknown[]; method_627: () => number; method_628: () => number }[];
    }) => undefined;

    // 789 obf: bootstrap._jax
    readonly method_632: () => void;

    // 789 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 789 obf: bootstrap._trg
        method_494: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 789 obf: bootstrap.bgq.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_633 * 4);
        const var4 = new Int32Array(PointLightConstants.field_633);
        let var5:
            | {
                  // 789 obf: bootstrap._trg
                  method_494: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_259 === undefined) {
            throw new Error('746 ');
        }
        super({ field_628: EffectId.field_540 });
        const var6: unknown = arg0.field_259;

        let var7:
            | {
                  // 789 obf: bootstrap._njq
                  method_626: () => number;

                  // 789 obf: bootstrap._dvo
                  getRecents: () => { getWorldPosition: () => unknown[]; method_627: () => number; method_628: () => number }[];
              }
            | undefined = undefined;
        this.method_452 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_515 = (): void => {
            var1();
        };

        this.method_629 = () => var7;

        this.method_630 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_626();
            }
        };

        this.method_631 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_626() > PointLightConstants.field_633) {
                throw new Error('747 ' + var7.method_626() + '747 ' + PointLightConstants.field_633);
            }
            var5 = undefined;
        };

        this.method_632 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_632;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_626();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_627();
                    var4[var3_2] = var4_2.method_628();
                }
                arg0.method_494(ShaderElement.field_367, var3);
                arg0.method_494(ShaderElement.field_368, var4);
                arg0.method_494(ShaderElement.field_366, var2);
            } else {
                arg0.method_494(ShaderElement.field_366, 0);
            }
            var5 = arg0;
        };
    }
}
