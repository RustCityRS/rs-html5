import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: bootstrap.na.a
// 822 obf: bootstrap.na
export class WaterExtinctionEffect extends Effect {
    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._kek
    readonly method_468: (arg0: number) => void;

    // 822 obf: bootstrap._kem
    readonly method_469: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 822 obf: bootstrap._ufl
        method_310: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 822 obf: bootstrap.na.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1084 ');
        }

        let var2: typeof arg0.field_236;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 822 obf: bootstrap._ufl
            method_310: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_477: EffectId.field_390 });
        var2 = arg0.field_236;

        this.method_277 = (): void => {
            var6 = false;
        };

        this.method_278 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_292 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_468 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_469 = (arg0: number, arg1: number): void => {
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
                        arg0.method_310(ShaderElement.field_310.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_310(ShaderElement.field_311.id), var4);
                    var2.gl.uniform1f(arg0.method_310(ShaderElement.field_312.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_310(ShaderElement.field_311.id), -999999999);
                var2.gl.uniform1f(arg0.method_310(ShaderElement.field_312.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
