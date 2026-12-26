import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: bootstrap.bxu.a
// 780 obf: bootstrap.bxu
export class GlobalEnvironmentMapping extends Effect {
    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._cxk
    readonly method_690: (arg0: {
        // 780 obf: bootstrap._juj
        method_582: () => void;

        // 780 obf: bootstrap._juh
        method_574: () => void;

        // 780 obf: bootstrap._esu
        method_573: () => number;
    }) => void;

    // 780 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: bootstrap.bxu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('694 ');
        }

        let var2: typeof arg0.field_266;
        let var3:
            | {
                  // 780 obf: bootstrap._juj
                  method_582: () => void;

                  // 780 obf: bootstrap._juh
                  method_574: () => void;

                  // 780 obf: bootstrap._esu
                  method_573: () => number;
              }
            | undefined = undefined;
        super({ field_397: EffectId.field_387 });
        var2 = arg0.field_266;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_264 = (): void => {};

        this.method_690 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_582();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_574();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_387, var3.method_573(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_155(ShaderElement.field_109, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_387, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_155(ShaderElement.field_109, var2_2);
            }
        };
    }
}
