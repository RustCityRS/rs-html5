import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: h.fva.a
// 855 obf: h.fva
export class PointLightEffect extends Effect {
    // 855 obf: h._efm
    override readonly disableInner: () => void;

    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._peh
    readonly method_6640: () => { method_6639: () => unknown; getRecents: () => unknown[] } | undefined;

    // 855 obf: h._pei
    readonly method_6641: () => unknown;

    // 855 obf: h._pek
    readonly method_6642: (arg0: {
        // 855 obf: h._dph
        method_6639: () => unknown;

        // 855 obf: h._dpg
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 855 obf: h._pem
    readonly method_6643: () => void;

    // 855 obf: h.bind
    readonly bind: (arg0: GLProgram) => undefined;

    // 855 obf: h.fva.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5: GLProgram | undefined = undefined;
        if (arg0.field_8698 === undefined) {
            throw new Error('2758 ');
        }
        super({ field_8840: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_8698;

        let var7:
            | {
                  // 855 obf: h._dph
                  method_6639: () => unknown;

                  // 855 obf: h._dpg
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_6560 = (): void => {
            var1();
        };

        this.method_6640 = () => var7;

        this.method_6641 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_6639();
            }
        };

        this.method_6642 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && (var7.method_6639() as number) > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('2759 ' + var7.method_6639() + '2759 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_6643 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_6643;
        this.bind = (arg0: GLProgram) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_6639();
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
