import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: bootstrap.byv.a
// 854 obf: bootstrap.byv
export class WaterExtinctionEffect extends Effect {
    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._khz
    readonly method_622: (arg0: number) => void;

    // 854 obf: bootstrap._kib
    readonly method_623: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 854 obf: bootstrap._usj
        method_274: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 854 obf: bootstrap.byv.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1348 ');
        }

        let var2: typeof arg0.field_261;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 854 obf: bootstrap._usj
            method_274: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_83: EffectId.field_94 });
        var2 = arg0.field_261;

        this.method_118 = (): void => {
            var6 = false;
        };

        this.method_119 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_131 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_622 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_623 = (arg0: number, arg1: number): void => {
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
                        arg0.method_274(ShaderElement.field_168.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_274(ShaderElement.field_169.id), var4);
                    var2.gl.uniform1f(arg0.method_274(ShaderElement.field_170.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_274(ShaderElement.field_169.id), -999999999);
                var2.gl.uniform1f(arg0.method_274(ShaderElement.field_170.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
