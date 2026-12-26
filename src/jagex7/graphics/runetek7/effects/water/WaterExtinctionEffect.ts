import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: bootstrap.bxe.b
// 783 obf: bootstrap.bxe
export class WaterExtinctionEffect extends Effect {
    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._jxj
    readonly method_1019: (arg0: number) => void;

    // 783 obf: bootstrap._jxl
    readonly method_1020: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 783 obf: bootstrap._tfq
        method_658: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 783 obf: bootstrap.bxe.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1238 ');
        }

        let var2: typeof arg0.field_159;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 783 obf: bootstrap._tfq
            method_658: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_916: EffectId.field_376 });
        var2 = arg0.field_159;

        this.method_699 = (): void => {
            var6 = false;
        };

        this.method_700 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_722 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_1019 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_1020 = (arg0: number, arg1: number): void => {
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
                        arg0.method_658(ShaderElement.field_296.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_658(ShaderElement.field_297.id), var4);
                    var2.gl.uniform1f(arg0.method_658(ShaderElement.field_298.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_658(ShaderElement.field_297.id), -999999999);
                var2.gl.uniform1f(arg0.method_658(ShaderElement.field_298.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
