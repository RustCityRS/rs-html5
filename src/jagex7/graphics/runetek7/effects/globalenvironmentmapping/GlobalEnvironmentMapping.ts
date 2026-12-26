import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: bootstrap.zc.a
// 855 obf: bootstrap.zc
export class GlobalEnvironmentMapping extends Effect {
    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._cze
    readonly method_590: (arg0: {
        // 855 obf: bootstrap._kfp
        method_91: () => void;

        // 855 obf: bootstrap._kfo
        method_90: () => void;

        // 855 obf: bootstrap._eub
        method_101: () => number;
    }) => void;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: bootstrap.zc.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('859 ');
        }

        let var2: typeof arg0.field_129;
        let var3:
            | {
                  // 855 obf: bootstrap._kfp
                  method_91: () => void;

                  // 855 obf: bootstrap._kfo
                  method_90: () => void;

                  // 855 obf: bootstrap._eub
                  method_101: () => number;
              }
            | undefined = undefined;
        super({ field_662: EffectId.field_102 });
        var2 = arg0.field_129;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_441 = (): void => {};

        this.method_590 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_91();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_90();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_102, var3.method_101(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_413(ShaderElement.field_217, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_102, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_413(ShaderElement.field_217, var2_2);
            }
        };
    }
}
