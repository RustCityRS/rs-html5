import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: bootstrap.bsu.a
// 854 obf: bootstrap.bsu
export class GlobalEnvironmentMapping extends Effect {
    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._czn
    readonly method_132: (arg0: {
        // 854 obf: bootstrap._kfg
        method_128: () => void;

        // 854 obf: bootstrap._kfe
        method_129: () => void;

        // 854 obf: bootstrap._eve
        method_130: () => number;
    }) => void;

    // 854 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: bootstrap.bsu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1068 ');
        }

        let var2: typeof arg0.field_261;
        let var3:
            | {
                  // 854 obf: bootstrap._kfg
                  method_128: () => void;

                  // 854 obf: bootstrap._kfe
                  method_129: () => void;

                  // 854 obf: bootstrap._eve
                  method_130: () => number;
              }
            | undefined = undefined;
        super({ field_83: EffectId.field_89 });
        var2 = arg0.field_261;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_131 = (): void => {};

        this.method_132 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_128();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_129();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_89, var3.method_130(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_133(ShaderElement.field_147, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_89, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_133(ShaderElement.field_147, var2_2);
            }
        };
    }
}
