import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: f.evj.a
// 831 obf: f.evj
export class WaterExtinctionEffect extends Effect {
    // 831 obf: f._efk
    override readonly enableInner: () => void;

    // 831 obf: f._efm
    override readonly disableInner: () => void;

    // 831 obf: f._cjr
    override readonly clearInner: () => void;

    // 831 obf: f._cjs
    readonly method_6548: () => void;

    // 831 obf: f._qhs
    readonly method_6624: (arg0: number) => void;

    // 831 obf: f._qhu
    readonly method_6625: (arg0: number, arg1: number) => void;

    // 831 obf: f.bind
    readonly bind: (arg0: {
        // 831 obf: f._nke
        method_6500: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 831 obf: f.evj.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8768 === undefined) {
            throw new Error('2792 ');
        }

        let var2: typeof arg0.field_8768;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 831 obf: f._nke
            method_6500: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_8910: EffectId.field_8788 });
        var2 = arg0.field_8768;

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

        this.method_6548 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_6624 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_6625 = (arg0: number, arg1: number): void => {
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
                        arg0.method_6500(ShaderElement.field_8652.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_6500(ShaderElement.field_8653.id), var4);
                    var2.gl.uniform1f(arg0.method_6500(ShaderElement.field_8654.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_6500(ShaderElement.field_8653.id), -999999999);
                var2.gl.uniform1f(arg0.method_6500(ShaderElement.field_8654.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
