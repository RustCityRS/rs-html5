import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: bootstrap.bce.a
// 855 obf: bootstrap.bce
export class WaterExtinctionEffect extends Effect {
    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._kio
    readonly method_574: (arg0: number) => void;

    // 855 obf: bootstrap._kiq
    readonly method_575: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 855 obf: bootstrap._usk
        method_407: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 855 obf: bootstrap.bce.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('1139 ');
        }

        let var2: typeof arg0.field_129;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 855 obf: bootstrap._usk
            method_407: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_662: EffectId.field_746 });
        var2 = arg0.field_129;

        this.method_371 = (): void => {
            var6 = false;
        };

        this.method_372 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_441 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_574 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_575 = (arg0: number, arg1: number): void => {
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
                        arg0.method_407(ShaderElement.field_238.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_407(ShaderElement.field_239.id), var4);
                    var2.gl.uniform1f(arg0.method_407(ShaderElement.field_240.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_407(ShaderElement.field_239.id), -999999999);
                var2.gl.uniform1f(arg0.method_407(ShaderElement.field_240.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
