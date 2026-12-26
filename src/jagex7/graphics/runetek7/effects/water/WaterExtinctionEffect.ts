import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: bootstrap.bmw.b
// 780 obf: bootstrap.bmw
export class WaterExtinctionEffect extends Effect {
    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._jwu
    readonly method_589: (arg0: number) => void;

    // 780 obf: bootstrap._jwv
    readonly method_590: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 780 obf: bootstrap._tek
        method_149: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 780 obf: bootstrap.bmw.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('961 ');
        }

        let var2: typeof arg0.field_266;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 780 obf: bootstrap._tek
            method_149: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_397: EffectId.field_392 });
        var2 = arg0.field_266;

        this.method_170 = (): void => {
            var6 = false;
        };

        this.method_171 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_264 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_589 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_590 = (arg0: number, arg1: number): void => {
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
                        arg0.method_149(ShaderElement.field_130.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_149(ShaderElement.field_131.id), var4);
                    var2.gl.uniform1f(arg0.method_149(ShaderElement.field_132.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_149(ShaderElement.field_131.id), -999999999);
                var2.gl.uniform1f(arg0.method_149(ShaderElement.field_132.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
