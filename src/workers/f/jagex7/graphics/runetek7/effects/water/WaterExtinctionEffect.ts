import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: f.eeu.a
// 858 obf: f.eeu
export class WaterExtinctionEffect extends Effect {
    // 858 obf: f._efk
    override readonly enableInner: () => void;

    // 858 obf: f._efm
    override readonly disableInner: () => void;

    // 858 obf: f._cjr
    override readonly clearInner: () => void;

    // 858 obf: f._cjs
    readonly method_4332: () => void;

    // 858 obf: f._qhs
    readonly method_4418: (arg0: number) => void;

    // 858 obf: f._qhu
    readonly method_4419: (arg0: number, arg1: number) => void;

    // 858 obf: f.bind
    readonly bind: (arg0: {
        // 858 obf: f._nke
        method_4295: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 858 obf: f.eeu.<init>
    constructor(arg0: {
        // 858 obf: f._bi
        field_5656: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_5656 === undefined) {
            throw new Error('2068 ');
        }

        let var2: typeof arg0.field_5656;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 858 obf: f._nke
            method_4295: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_5678: EffectId.field_5676 });
        var2 = arg0.field_5656;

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

        this.method_4332 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_4418 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_4419 = (arg0: number, arg1: number): void => {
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
                        arg0.method_4295(ShaderElement.field_5527.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_4295(ShaderElement.field_5528.id), var4);
                    var2.gl.uniform1f(arg0.method_4295(ShaderElement.field_5529.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_4295(ShaderElement.field_5528.id), -999999999);
                var2.gl.uniform1f(arg0.method_4295(ShaderElement.field_5529.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
