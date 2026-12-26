import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: bootstrap.cax.a
// 822 obf: bootstrap.cax
export class PointLightEffect extends Effect {
    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._jga
    readonly method_520: () => { method_517: () => number; getRecents: () => unknown[] } | undefined;

    // 822 obf: bootstrap._jgc
    readonly method_521: () => unknown;

    // 822 obf: bootstrap._jge
    readonly method_522: (arg0: {
        // 822 obf: bootstrap._nrg
        method_517: () => number;

        // 822 obf: bootstrap._dxh
        getRecents: () => { getWorldPosition: () => unknown[]; method_518: () => number; method_519: () => number }[];
    }) => undefined;

    // 822 obf: bootstrap._jgf
    readonly method_523: () => void;

    // 822 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 822 obf: bootstrap._ugc
        method_197: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 822 obf: bootstrap.cax.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_405 * 4);
        const var4 = new Int32Array(PointLightConstants.field_405);
        let var5:
            | {
                  // 822 obf: bootstrap._ugc
                  method_197: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_236 === undefined) {
            throw new Error('1054 ');
        }
        super({ field_477: EffectId.field_383 });
        const var6: unknown = arg0.field_236;

        let var7:
            | {
                  // 822 obf: bootstrap._nrg
                  method_517: () => number;

                  // 822 obf: bootstrap._dxh
                  getRecents: () => { getWorldPosition: () => unknown[]; method_518: () => number; method_519: () => number }[];
              }
            | undefined = undefined;
        this.method_278 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_292 = (): void => {
            var1();
        };

        this.method_520 = () => var7;

        this.method_521 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_517();
            }
        };

        this.method_522 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_517() > PointLightConstants.field_405) {
                throw new Error('1055 ' + var7.method_517() + '1055 ' + PointLightConstants.field_405);
            }
            var5 = undefined;
        };

        this.method_523 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_523;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_517();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_518();
                    var4[var3_2] = var4_2.method_519();
                }
                arg0.method_197(ShaderElement.field_270, var3);
                arg0.method_197(ShaderElement.field_271, var4);
                arg0.method_197(ShaderElement.field_269, var2);
            } else {
                arg0.method_197(ShaderElement.field_269, 0);
            }
            var5 = arg0;
        };
    }
}
