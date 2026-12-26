import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: g.fva.a
// 858 obf: g.fva
export class PointLightEffect extends Effect {
    // 858 obf: g._efm
    override readonly disableInner: () => void;

    // 858 obf: g._cjr
    override readonly clearInner: () => void;

    // 858 obf: g._cjs
    readonly method_5372: () => void;

    // 858 obf: g._peh
    readonly method_5452: () => { method_5451: () => unknown; getRecents: () => unknown[] } | undefined;

    // 858 obf: g._pei
    readonly method_5453: () => unknown;

    // 858 obf: g._pek
    readonly method_5454: (arg0: {
        // 858 obf: g._dph
        method_5451: () => unknown;

        // 858 obf: g._dpg
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 858 obf: g._pem
    readonly method_5455: () => void;

    // 858 obf: g.bind
    readonly bind: (arg0: GLProgram) => undefined;

    // 858 obf: g.fva.<init>
    constructor(arg0: {
        // 858 obf: g._bi
        field_6982: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5: GLProgram | undefined = undefined;
        if (arg0.field_6982 === undefined) {
            throw new Error('2758 ');
        }
        super({ field_7124: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_6982;

        let var7:
            | {
                  // 858 obf: g._dph
                  method_5451: () => unknown;

                  // 858 obf: g._dpg
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_5372 = (): void => {
            var1();
        };

        this.method_5452 = () => var7;

        this.method_5453 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_5451();
            }
        };

        this.method_5454 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && (var7.method_5451() as number) > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('2759 ' + var7.method_5451() + '2759 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_5455 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_5455;
        this.bind = (arg0: GLProgram) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_5451();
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
