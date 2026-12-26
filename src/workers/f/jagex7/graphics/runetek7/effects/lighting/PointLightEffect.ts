import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: f.eak.a
// 854 obf: f.eak
export class PointLightEffect extends Effect {
    // 854 obf: f._efm
    override readonly disableInner: () => void;

    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._peh
    readonly method_5651: () => { method_5650: () => unknown; getRecents: () => unknown[] } | undefined;

    // 854 obf: f._pei
    readonly method_5652: () => unknown;

    // 854 obf: f._pek
    readonly method_5653: (arg0: {
        // 854 obf: f._dph
        method_5650: () => unknown;

        // 854 obf: f._dpg
        getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
    }) => undefined;

    // 854 obf: f._pem
    readonly method_5654: () => void;

    // 854 obf: f.bind
    readonly bind: (arg0: GLProgram) => undefined;

    // 854 obf: f.eak.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
        const var4 = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        let var5: GLProgram | undefined = undefined;
        if (arg0.field_7384 === undefined) {
            throw new Error('2034 ');
        }
        super({ field_7406: EffectId.POINTLIGHT });
        const var6: unknown = arg0.field_7384;

        let var7:
            | {
                  // 854 obf: f._dph
                  method_5650: () => unknown;

                  // 854 obf: f._dpg
                  getRecents: () => { getWorldPosition: () => unknown[]; getRadius: () => number; getRGB: () => number }[];
              }
            | undefined = undefined;
        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_5524 = (): void => {
            var1();
        };

        this.method_5651 = () => var7;

        this.method_5652 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_5650();
            }
        };

        this.method_5653 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && (var7.method_5650() as number) > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
                throw new Error('2035 ' + var7.method_5650() + '2035 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
            }
            var5 = undefined;
        };

        this.method_5654 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_5654;
        this.bind = (arg0: GLProgram) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_5650();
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
