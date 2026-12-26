import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: e.eak.a
// 822 obf: e.eak
export class PointLightEffect extends Effect {
    // 822 obf: e._efm
    override readonly disableInner: () => void;

    // 822 obf: e._internal_cjr
    override readonly clearInner: () => void;

    // 822 obf: e._cjs
    readonly method_5537: () => void;

    // 822 obf: e._peh
    readonly method_5663: () => { method_5662: () => unknown; getRecents: () => unknown[] } | undefined;

    // 822 obf: e._pei
    readonly method_5664: () => unknown;

    // 822 obf: e._pek
    readonly method_5665: (arg0: {
        // 822 obf: e._dph
        method_5662: () => unknown;

        // 822 obf: e._dpg
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 822 obf: e._pem
    readonly method_5666: () => void;

    // 822 obf: e.bind
    readonly bind: (arg0: GLProgram) => undefined;

    // 822 obf: e.eak.<init>
    constructor(arg0: {
        // 822 obf: e._bi
        field_7407: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5: GLProgram | undefined = undefined;
        if (arg0.field_7407 === undefined) {
            throw new Error('2034 ');
        }
        super({ field_7429: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_7407;

        let var7:
            | {
                  // 822 obf: e._dph
                  method_5662: () => unknown;

                  // 822 obf: e._dpg
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_5537 = (): void => {
            var1();
        };

        this.method_5663 = () => var7;

        this.method_5664 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_5662();
            }
        };

        this.method_5665 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && (var7.method_5662() as number) > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('2035 ' + var7.method_5662() + '2035 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_5666 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_5666;
        this.bind = (arg0: GLProgram) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_5662();
                for (let var3_2 = 0; var3_2 < (var2 as number); var3_2++) {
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
