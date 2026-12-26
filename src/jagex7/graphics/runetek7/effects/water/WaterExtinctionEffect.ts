import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: bootstrap.byp.a
// 789 obf: bootstrap.byp
export class WaterExtinctionEffect extends Effect {
    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._jzx
    readonly method_639: (arg0: number) => void;

    // 789 obf: bootstrap._jzy
    readonly method_640: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 789 obf: bootstrap._tqo
        method_488: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 789 obf: bootstrap.byp.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('776 ');
        }

        let var2: typeof arg0.field_259;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 789 obf: bootstrap._tqo
            method_488: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_628: EffectId.field_547 });
        var2 = arg0.field_259;

        this.method_451 = (): void => {
            var6 = false;
        };

        this.method_452 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_515 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_639 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_640 = (arg0: number, arg1: number): void => {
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
                        arg0.method_488(ShaderElement.field_407.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_488(ShaderElement.field_408.id), var4);
                    var2.gl.uniform1f(arg0.method_488(ShaderElement.field_409.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_488(ShaderElement.field_408.id), -999999999);
                var2.gl.uniform1f(arg0.method_488(ShaderElement.field_409.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
