import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: bootstrap.bkn.a
// 855 obf: bootstrap.bkn
export class PointLightEffect extends Effect {
    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._jjs
    readonly method_598: () => { method_595: () => number; getRecents: () => unknown[] } | undefined;

    // 855 obf: bootstrap._jju
    readonly method_599: () => unknown;

    // 855 obf: bootstrap._jjv
    readonly method_600: (arg0: {
        // 855 obf: bootstrap._nwh
        method_595: () => number;

        // 855 obf: bootstrap._due
        getRecents: () => { getWorldPosition: () => unknown[]; method_596: () => number; method_597: () => number }[];
    }) => undefined;

    // 855 obf: bootstrap._jjw
    readonly method_601: () => void;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 855 obf: bootstrap._usz
        method_413: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 855 obf: bootstrap.bkn.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_660 * 4);
        const var4 = new Int32Array(PointLightConstants.field_660);
        let var5:
            | {
                  // 855 obf: bootstrap._usz
                  method_413: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_129 === undefined) {
            throw new Error('1109 ');
        }
        super({ field_662: EffectId.field_741 });
        const var6: unknown = arg0.field_129;

        let var7:
            | {
                  // 855 obf: bootstrap._nwh
                  method_595: () => number;

                  // 855 obf: bootstrap._due
                  getRecents: () => { getWorldPosition: () => unknown[]; method_596: () => number; method_597: () => number }[];
              }
            | undefined = undefined;
        this.method_372 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_441 = (): void => {
            var1();
        };

        this.method_598 = () => var7;

        this.method_599 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_595();
            }
        };

        this.method_600 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_595() > PointLightConstants.field_660) {
                throw new Error('1110 ' + var7.method_595() + '1110 ' + PointLightConstants.field_660);
            }
            var5 = undefined;
        };

        this.method_601 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_601;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_595();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_596();
                    var4[var3_2] = var4_2.method_597();
                }
                arg0.method_413(ShaderElement.field_198, var3);
                arg0.method_413(ShaderElement.field_199, var4);
                arg0.method_413(ShaderElement.field_197, var2);
            } else {
                arg0.method_413(ShaderElement.field_197, 0);
            }
            var5 = arg0;
        };
    }
}
