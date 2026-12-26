import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: f.fva.a
// 789 obf: f.fva
export class PointLightEffect extends Effect {
    // 789 obf: f._efm
    override readonly disableInner: () => void;

    // 789 obf: f._cjr
    override readonly clearInner: () => void;

    // 789 obf: f._cjs
    readonly method_6416: () => void;

    // 789 obf: f._peh
    readonly method_6496: () => { method_6495: () => unknown; getRecents: () => unknown[] } | undefined;

    // 789 obf: f._pei
    readonly method_6497: () => unknown;

    // 789 obf: f._pek
    readonly method_6498: (arg0: {
        // 789 obf: f._dph
        method_6495: () => unknown;

        // 789 obf: f._dpg
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 789 obf: f._pem
    readonly method_6499: () => void;

    // 789 obf: f.bind
    readonly bind: (arg0: GLProgram) => undefined;

    // 789 obf: f.fva.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5: GLProgram | undefined = undefined;
        if (arg0.field_8498 === undefined) {
            throw new Error('2758 ');
        }
        super({ field_8640: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_8498;

        let var7:
            | {
                  // 789 obf: f._dph
                  method_6495: () => unknown;

                  // 789 obf: f._dpg
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_6416 = (): void => {
            var1();
        };

        this.method_6496 = () => var7;

        this.method_6497 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_6495();
            }
        };

        this.method_6498 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && (var7.method_6495() as number) > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('2759 ' + var7.method_6495() + '2759 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_6499 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_6499;
        this.bind = (arg0: GLProgram) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_6495();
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
