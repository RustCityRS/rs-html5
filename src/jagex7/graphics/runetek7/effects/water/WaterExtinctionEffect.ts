import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: bootstrap.hd.a
// 858 obf: bootstrap.hd
export class WaterExtinctionEffect extends Effect {
    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._kio
    readonly method_385: (arg0: number) => void;

    // 858 obf: bootstrap._kiq
    readonly method_386: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 858 obf: bootstrap._uqw
        method_175: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 858 obf: bootstrap.hd.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1212 ');
        }

        let var2: typeof arg0.field_33;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 858 obf: bootstrap._uqw
            method_175: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_339: EffectId.field_347 });
        var2 = arg0.field_33;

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

        this.method_204 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_385 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_386 = (arg0: number, arg1: number): void => {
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
                        arg0.method_175(ShaderElement.field_141.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_175(ShaderElement.field_142.id), var4);
                    var2.gl.uniform1f(arg0.method_175(ShaderElement.field_143.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_175(ShaderElement.field_142.id), -999999999);
                var2.gl.uniform1f(arg0.method_175(ShaderElement.field_143.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
