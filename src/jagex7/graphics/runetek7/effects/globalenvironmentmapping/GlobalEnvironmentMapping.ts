import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: bootstrap.bwh.a
// 822 obf: bootstrap.bwh
export class GlobalEnvironmentMapping extends Effect {
    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._cyw
    readonly method_470: (arg0: {
        // 822 obf: bootstrap._kby
        method_156: () => void;

        // 822 obf: bootstrap._kbw
        method_155: () => void;

        // 822 obf: bootstrap._exr
        method_165: () => number;
    }) => void;

    // 822 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: bootstrap.bwh.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('805 ');
        }

        let var2: typeof arg0.field_236;
        let var3:
            | {
                  // 822 obf: bootstrap._kby
                  method_156: () => void;

                  // 822 obf: bootstrap._kbw
                  method_155: () => void;

                  // 822 obf: bootstrap._exr
                  method_165: () => number;
              }
            | undefined = undefined;
        super({ field_477: EffectId.field_224 });
        var2 = arg0.field_236;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_292 = (): void => {};

        this.method_470 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_156();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_155();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_224, var3.method_165(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_197(ShaderElement.field_289, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_224, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_197(ShaderElement.field_289, var2_2);
            }
        };
    }
}
