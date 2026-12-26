import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: g.evj.a
// 783 obf: g.evj
export class WaterExtinctionEffect extends Effect {
    // 783 obf: g._efk
    override readonly enableInner: () => void;

    // 783 obf: g._efm
    override readonly disableInner: () => void;

    // 783 obf: g._cjr
    override readonly clearInner: () => void;

    // 783 obf: g._cjs
    readonly method_6332: () => void;

    // 783 obf: g._qhs
    readonly method_6408: (arg0: number) => void;

    // 783 obf: g._qhu
    readonly method_6409: (arg0: number, arg1: number) => void;

    // 783 obf: g.bind
    readonly bind: (arg0: {
        // 783 obf: g._nke
        method_6284: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 783 obf: g.evj.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8390 === undefined) {
            throw new Error('2792 ');
        }

        let var2: typeof arg0.field_8390;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 783 obf: g._nke
            method_6284: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_8532: EffectId.field_8410 });
        var2 = arg0.field_8390;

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

        this.method_6332 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_6408 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_6409 = (arg0: number, arg1: number): void => {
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
                        arg0.method_6284(ShaderElement.field_8272.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_6284(ShaderElement.field_8273.id), var4);
                    var2.gl.uniform1f(arg0.method_6284(ShaderElement.field_8274.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_6284(ShaderElement.field_8273.id), -999999999);
                var2.gl.uniform1f(arg0.method_6284(ShaderElement.field_8274.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
