import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: f.eeu.a
// 854 obf: f.eeu
export class WaterExtinctionEffect extends Effect {
    // 854 obf: f._efk
    override readonly enableInner: () => void;

    // 854 obf: f._efm
    override readonly disableInner: () => void;

    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._qhs
    readonly method_5610: (arg0: number) => void;

    // 854 obf: f._qhu
    readonly method_5611: (arg0: number, arg1: number) => void;

    // 854 obf: f.bind
    readonly bind: (arg0: {
        // 854 obf: f._nke
        method_5488: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 854 obf: f.eeu.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7384 === undefined) {
            throw new Error('2068 ');
        }

        let var2: typeof arg0.field_7384;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 854 obf: f._nke
            method_5488: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_7406: EffectId.field_7404 });
        var2 = arg0.field_7384;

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

        this.method_5524 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_5610 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_5611 = (arg0: number, arg1: number): void => {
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
                        arg0.method_5488(ShaderElement.field_7256.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_5488(ShaderElement.field_7257.id), var4);
                    var2.gl.uniform1f(arg0.method_5488(ShaderElement.field_7258.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_5488(ShaderElement.field_7257.id), -999999999);
                var2.gl.uniform1f(arg0.method_5488(ShaderElement.field_7258.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
