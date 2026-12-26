import { PointLightConstants } from '../../lighting/PointLightConstants';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: bootstrap.bdq.a
// 831 obf: bootstrap.bdq
export class PointLightEffect extends Effect {
    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._jma
    readonly method_503: () => { method_500: () => number; getRecents: () => unknown[] } | undefined;

    // 831 obf: bootstrap._jmb
    readonly method_504: () => unknown;

    // 831 obf: bootstrap._jmd
    readonly method_505: (arg0: {
        // 831 obf: bootstrap._nwz
        method_500: () => number;

        // 831 obf: bootstrap._dxo
        getRecents: () => { getWorldPosition: () => unknown[]; method_501: () => number; method_502: () => number }[];
    }) => undefined;

    // 831 obf: bootstrap._jmf
    readonly method_506: () => void;

    // 831 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 831 obf: bootstrap._uqh
        method_364: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
    }) => undefined;

    // 831 obf: bootstrap.bdq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: unknown;
    }) {
        let var1: () => void;

        const var3 = new Float32Array(PointLightConstants.field_933 * 4);
        const var4 = new Int32Array(PointLightConstants.field_933);
        let var5:
            | {
                  // 831 obf: bootstrap._uqh
                  method_364: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
              }
            | undefined = undefined;
        if (arg0.field_936 === undefined) {
            throw new Error('317 ');
        }
        super({ field_934: EffectId.field_643 });
        const var6: unknown = arg0.field_936;

        let var7:
            | {
                  // 831 obf: bootstrap._nwz
                  method_500: () => number;

                  // 831 obf: bootstrap._dxo
                  getRecents: () => { getWorldPosition: () => unknown[]; method_501: () => number; method_502: () => number }[];
              }
            | undefined = undefined;
        this.method_349 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var1();
        };

        this.method_363 = (): void => {
            var1();
        };

        this.method_503 = () => var7;

        this.method_504 = () => {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7.method_500();
            }
        };

        this.method_505 = (arg0) => {
            if (var7 === arg0) {
                return;
            }
            var7 = arg0;
            if (var7 !== undefined && var7.method_500() > PointLightConstants.field_933) {
                throw new Error('318 ' + var7.method_500() + '318 ' + PointLightConstants.field_933);
            }
            var5 = undefined;
        };

        this.method_506 = (): void => {
            var7 = undefined;
        };
        var1 = this.method_506;
        this.bind = (arg0) => {
            if (var5 === arg0) {
                return;
            }
            if (var7 !== undefined) {
                const var1 = var7.getRecents();
                const var2 = var7.method_500();
                for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                    const var4_2 = var1[var3_2];
                    const var5_2 = var4_2.getWorldPosition();
                    var3[4 * var3_2 + 0] = var5_2[0] as number;
                    var3[4 * var3_2 + 1] = var5_2[1] as number;
                    var3[4 * var3_2 + 2] = var5_2[2] as number;
                    var3[4 * var3_2 + 3] = 1 / var4_2.method_501();
                    var4[var3_2] = var4_2.method_502();
                }
                arg0.method_364(ShaderElement.field_735, var3);
                arg0.method_364(ShaderElement.field_736, var4);
                arg0.method_364(ShaderElement.field_734, var2);
            } else {
                arg0.method_364(ShaderElement.field_734, 0);
            }
            var5 = arg0;
        };
    }
}
