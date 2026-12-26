import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: bootstrap.bmd.a
// 780 obf: bootstrap.bmd
export class PointLightEffect extends Effect {
    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._iyy
    readonly method_648: () => { method_645: () => number; getRecents: () => unknown[] } | undefined;

    // 780 obf: bootstrap._iza
    readonly method_649: () => unknown;

    // 780 obf: bootstrap._izc
    readonly method_650: (arg0: {
        // 780 obf: bootstrap._nct
        method_645: () => number;

        // 780 obf: bootstrap._duz
        getRecents: () => { getWorldPosition: () => unknown[]; method_646: () => number; method_647: () => number }[];
    }) => undefined;

    // 780 obf: bootstrap._ize
    readonly method_651: () => void;

    // 780 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 780 obf: bootstrap._tfd
        method_155: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 780 obf: bootstrap.bmd.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_547 * 4);
        const var4 = new Int32Array(PointLightConstants.field_547);
        let var5:
            | {
                  // 780 obf: bootstrap._tfd
                  method_155: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_266 === undefined) {
            throw new Error('932 ');
        }
        super({ field_397: EffectId.field_384 });
        const var6: unknown = arg0.field_266;

        let var7:
            | {
                  // 780 obf: bootstrap._nct
                  method_645: () => number;

                  // 780 obf: bootstrap._duz
                  getRecents: () => { getWorldPosition: () => unknown[]; method_646: () => number; method_647: () => number }[];
              }
            | undefined = undefined;
        this.method_171 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_264 = (): void => {
            var1();
        };

        this.method_648 = () => var7;

        this.method_649 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_645();
            }
        };

        this.method_650 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_645() > PointLightConstants.field_547) {
                throw new Error('933 ' + var7.method_645() + '933 ' + PointLightConstants.field_547);
            }
            var5 = undefined;
        };

        this.method_651 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_651;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_645();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_646();
                    var4[var3_2] = var4_2.method_647();
                }
                arg0.method_155(ShaderElement.field_90, var3);
                arg0.method_155(ShaderElement.field_91, var4);
                arg0.method_155(ShaderElement.field_89, var2);
            } else {
                arg0.method_155(ShaderElement.field_89, 0);
            }
            var5 = arg0;
        };
    }
}
