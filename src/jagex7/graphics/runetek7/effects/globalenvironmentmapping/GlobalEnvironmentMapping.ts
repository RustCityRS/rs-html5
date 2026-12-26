import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: bootstrap.bdu.a
// 789 obf: bootstrap.bdu
export class GlobalEnvironmentMapping extends Effect {
    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._cyl
    readonly method_670: (arg0: {
        // 789 obf: bootstrap._jxf
        method_167: () => void;

        // 789 obf: bootstrap._jxe
        method_166: () => void;

        // 789 obf: bootstrap._eup
        method_178: () => number;
    }) => void;

    // 789 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: bootstrap.bdu.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('508 ');
        }

        let var2: typeof arg0.field_259;
        let var3:
            | {
                  // 789 obf: bootstrap._jxf
                  method_167: () => void;

                  // 789 obf: bootstrap._jxe
                  method_166: () => void;

                  // 789 obf: bootstrap._eup
                  method_178: () => number;
              }
            | undefined = undefined;
        super({ field_628: EffectId.field_250 });
        var2 = arg0.field_259;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_515 = (): void => {};

        this.method_670 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_167();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_166();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_250, var3.method_178(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_494(ShaderElement.field_386, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_250, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_494(ShaderElement.field_386, var2_2);
            }
        };
    }
}
