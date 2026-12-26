import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: e.eeu.a
// 783 obf: e.eeu
export class WaterExtinctionEffect extends Effect {
    // 783 obf: e._internal_efk
    override readonly enableInner: () => void;

    // 783 obf: e._efm
    override readonly disableInner: () => void;

    // 783 obf: e._cjr
    override readonly clearInner: () => void;

    // 783 obf: e._cjs
    readonly method_5302: () => void;

    // 783 obf: e._qhs
    readonly method_5386: (arg0: number) => void;

    // 783 obf: e._qhu
    readonly method_5387: (arg0: number, arg1: number) => void;

    // 783 obf: e.bind
    readonly bind: (arg0: {
        // 783 obf: e._nke
        method_5265: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 783 obf: e.eeu.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7069 === undefined) {
            throw new Error('2068 ');
        }

        let var2: typeof arg0.field_7069;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 783 obf: e._nke
            method_5265: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_7091: EffectId.field_7089 });
        var2 = arg0.field_7069;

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

        this.method_5302 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_5386 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_5387 = (arg0: number, arg1: number): void => {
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
                        arg0.method_5265(ShaderElement.field_6941.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_5265(ShaderElement.field_6942.id), var4);
                    var2.gl.uniform1f(arg0.method_5265(ShaderElement.field_6943.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_5265(ShaderElement.field_6942.id), -999999999);
                var2.gl.uniform1f(arg0.method_5265(ShaderElement.field_6943.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
