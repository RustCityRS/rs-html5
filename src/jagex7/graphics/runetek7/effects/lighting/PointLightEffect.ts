import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: bootstrap.bzz.a
// 858 obf: bootstrap.bzz
export class PointLightEffect extends Effect {
    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._jjz
    readonly method_369: () => { method_368: () => number; getRecents: () => unknown[] } | undefined;

    // 858 obf: bootstrap._jka
    readonly method_370: () => unknown;

    // 858 obf: bootstrap._jkb
    readonly method_371: (arg0: {
        // 858 obf: bootstrap._nwb
        method_368: () => number;

        // 858 obf: bootstrap._duy
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 858 obf: bootstrap._jkd
    readonly method_372: () => void;

    // 858 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 858 obf: bootstrap._urm
        setUniform: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 858 obf: bootstrap.bzz.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5:
            | {
                  // 858 obf: bootstrap._urm
                  setUniform: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_33 === undefined) {
            throw new Error('1182 ');
        }
        super({ field_339: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_33;

        let var7:
            | {
                  // 858 obf: bootstrap._nwb
                  method_368: () => number;

                  // 858 obf: bootstrap._duy
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_204 = (): void => {
            var1();
        };

        this.method_369 = () => var7;

        this.method_370 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_368();
            }
        };

        this.method_371 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_368() > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('1183 ' + var7.method_368() + '1183 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_372 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_372;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_368();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.getRadius();
                    var4[var3_2] = var4_2.getRGB();
                }
                arg0.setUniform(ShaderElement.uPointLightPositions, var3);
                arg0.setUniform(ShaderElement.uPointLightColours, var4);
                arg0.setUniform(ShaderElement.uPointLightCount, var2);
            } else {
                arg0.setUniform(ShaderElement.uPointLightCount, 0);
            }
            var5 = arg0;
        };
    }
}
