import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: h.evj.a
// 855 obf: h.evj
export class WaterExtinctionEffect extends Effect {
    // 855 obf: h._efk
    override readonly enableInner: () => void;

    // 855 obf: h._efm
    override readonly disableInner: () => void;

    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._qhs
    readonly method_6636: (arg0: number) => void;

    // 855 obf: h._qhu
    readonly method_6637: (arg0: number, arg1: number) => void;

    // 855 obf: h.bind
    readonly bind: (arg0: {
        // 855 obf: h._nke
        method_6512: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 855 obf: h.evj.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8698 === undefined) {
            throw new Error('2792 ');
        }

        let var2: typeof arg0.field_8698;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 855 obf: h._nke
            method_6512: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_8840: EffectId.field_8718 });
        var2 = arg0.field_8698;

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

        this.method_6560 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_6636 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_6637 = (arg0: number, arg1: number): void => {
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
                        arg0.method_6512(ShaderElement.field_8580.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_6512(ShaderElement.field_8581.id), var4);
                    var2.gl.uniform1f(arg0.method_6512(ShaderElement.field_8582.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_6512(ShaderElement.field_8581.id), -999999999);
                var2.gl.uniform1f(arg0.method_6512(ShaderElement.field_8582.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
