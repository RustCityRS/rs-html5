import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: bootstrap.ww.a
// 783 obf: bootstrap.ww
export class GlobalEnvironmentMapping extends Effect {
    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._cxm
    readonly method_1018: (arg0: {
        // 783 obf: bootstrap._jus
        method_66: () => void;

        // 783 obf: bootstrap._juq
        method_65: () => void;

        // 783 obf: bootstrap._esf
        method_180: () => number;
    }) => void;

    // 783 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: bootstrap.ww.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('970 ');
        }

        let var2: typeof arg0.field_159;
        let var3:
            | {
                  // 783 obf: bootstrap._jus
                  method_66: () => void;

                  // 783 obf: bootstrap._juq
                  method_65: () => void;

                  // 783 obf: bootstrap._esf
                  method_180: () => number;
              }
            | undefined = undefined;
        super({ field_916: EffectId.field_150 });
        var2 = arg0.field_159;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_722 = (): void => {};

        this.method_1018 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_66();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_65();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_150, var3.method_180(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_664(ShaderElement.field_275, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_150, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_664(ShaderElement.field_275, var2_2);
            }
        };
    }
}
