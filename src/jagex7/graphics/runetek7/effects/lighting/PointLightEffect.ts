import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: bootstrap.bo.a
// 783 obf: bootstrap.bo
export class PointLightEffect extends Effect {
    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._iyr
    readonly method_1034: () => { method_1032: () => number; getRecents: () => unknown[] } | undefined;

    // 783 obf: bootstrap._iys
    readonly method_1035: () => unknown;

    // 783 obf: bootstrap._iyt
    readonly method_1036: (arg0: {
        // 783 obf: bootstrap._nbw
        method_1032: () => number;

        // 783 obf: bootstrap._due
        getRecents: () => { getWorldPosition: () => unknown[]; method_1033: () => number; method_229: () => number }[];
    }) => undefined;

    // 783 obf: bootstrap._iyv
    readonly method_1037: () => void;

    // 783 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 783 obf: bootstrap._tgh
        method_664: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 783 obf: bootstrap.bo.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_850 * 4);
        const var4 = new Int32Array(PointLightConstants.field_850);
        let var5:
            | {
                  // 783 obf: bootstrap._tgh
                  method_664: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_159 === undefined) {
            throw new Error('1208 ');
        }
        super({ field_916: EffectId.field_368 });
        const var6: unknown = arg0.field_159;

        let var7:
            | {
                  // 783 obf: bootstrap._nbw
                  method_1032: () => number;

                  // 783 obf: bootstrap._due
                  getRecents: () => { getWorldPosition: () => unknown[]; method_1033: () => number; method_229: () => number }[];
              }
            | undefined = undefined;
        this.method_700 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_722 = (): void => {
            var1();
        };

        this.method_1034 = () => var7;

        this.method_1035 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_1032();
            }
        };

        this.method_1036 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_1032() > PointLightConstants.field_850) {
                throw new Error('1209 ' + var7.method_1032() + '1209 ' + PointLightConstants.field_850);
            }
            var5 = undefined;
        };

        this.method_1037 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_1037;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_1032();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_1033();
                    var4[var3_2] = var4_2.method_229();
                }
                arg0.method_664(ShaderElement.field_256, var3);
                arg0.method_664(ShaderElement.field_257, var4);
                arg0.method_664(ShaderElement.field_255, var2);
            } else {
                arg0.method_664(ShaderElement.field_255, 0);
            }
            var5 = arg0;
        };
    }
}
