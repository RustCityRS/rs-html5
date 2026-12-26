import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: d.eeu.a
// 831 obf: d.eeu
export class WaterExtinctionEffect extends Effect {
    // 831 obf: d._efk
    override readonly enableInner: () => void;

    // 831 obf: d._efm
    override readonly disableInner: () => void;

    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._internal_qhs
    readonly _internal_qhs: (arg0: number) => void;

    // 831 obf: d._internal_qhu
    readonly _internal_qhu: (arg0: number, arg1: number) => void;

    // 831 obf: d.bind
    readonly bind: (arg0: {
        // 831 obf: d._nke
        method_5477: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 831 obf: d.eeu.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('2068 ');
        }

        let var2: typeof arg0.field_7452;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 831 obf: d._nke
            method_5477: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_7473: EffectId.field_7471 });
        var2 = arg0.field_7452;

        this.enableInner = (): void => {
            var6 = false;
        };

        this.disableInner = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_5514 = (): void => {
            var7 = null;
            var6 = false;
        };

        this._internal_qhs = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this._internal_qhu = (arg0: number, arg1: number): void => {
            if (var4 !== arg0 || var5 !== arg1) {
                var4 = arg0;
                var5 = arg1;
                var6 = false;
            }
        };

        this.bind = (arg0): void => {
            if (this.isEnabled()) {
                if (arg0 !== var7 || !var6) {
                    var2.gl.uniform3f(
                        arg0.method_5477(ShaderElement.field_7323.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_5477(ShaderElement.field_7324.id), var4);
                    var2.gl.uniform1f(arg0.method_5477(ShaderElement.field_7325.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_5477(ShaderElement.field_7324.id), -999999999);
                var2.gl.uniform1f(arg0.method_5477(ShaderElement.field_7325.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
