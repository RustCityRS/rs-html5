import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: bootstrap.bch.a
// 854 obf: bootstrap.bch
export class PointLightEffect extends Effect {
    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._jjp
    readonly method_595: () => { method_592: () => number; getRecents: () => unknown[] } | undefined;

    // 854 obf: bootstrap._jjq
    readonly method_596: () => unknown;

    // 854 obf: bootstrap._jjs
    readonly method_597: (arg0: {
        // 854 obf: bootstrap._nvx
        method_592: () => number;

        // 854 obf: bootstrap._dux
        getRecents: () => { getWorldPosition: () => unknown[]; method_593: () => number; method_594: () => number }[];
    }) => undefined;

    // 854 obf: bootstrap._jjt
    readonly method_598: () => void;

    // 854 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 854 obf: bootstrap._utc
        method_133: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 854 obf: bootstrap.bch.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_342 * 4);
        const var4 = new Int32Array(PointLightConstants.field_342);
        let var5:
            | {
                  // 854 obf: bootstrap._utc
                  method_133: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_261 === undefined) {
            throw new Error('1318 ');
        }
        super({ field_83: EffectId.field_85 });
        const var6: unknown = arg0.field_261;

        let var7:
            | {
                  // 854 obf: bootstrap._nvx
                  method_592: () => number;

                  // 854 obf: bootstrap._dux
                  getRecents: () => { getWorldPosition: () => unknown[]; method_593: () => number; method_594: () => number }[];
              }
            | undefined = undefined;
        this.method_119 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_131 = (): void => {
            var1();
        };

        this.method_595 = () => var7;

        this.method_596 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_592();
            }
        };

        this.method_597 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_592() > PointLightConstants.field_342) {
                throw new Error('1319 ' + var7.method_592() + '1319 ' + PointLightConstants.field_342);
            }
            var5 = undefined;
        };

        this.method_598 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_598;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_592();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_593();
                    var4[var3_2] = var4_2.method_594();
                }
                arg0.method_133(ShaderElement.field_128, var3);
                arg0.method_133(ShaderElement.field_129, var4);
                arg0.method_133(ShaderElement.field_127, var2);
            } else {
                arg0.method_133(ShaderElement.field_127, 0);
            }
            var5 = arg0;
        };
    }
}
