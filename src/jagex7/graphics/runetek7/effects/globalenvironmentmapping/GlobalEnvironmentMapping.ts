import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: bootstrap.bgr.a
// 858 obf: bootstrap.bgr
export class GlobalEnvironmentMapping extends Effect {
    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._czv
    readonly method_284: (arg0: {
        // 858 obf: bootstrap._kfv
        decRefCount: () => void;

        // 858 obf: bootstrap._kfu
        incRefCount: () => void;

        // 858 obf: bootstrap._euj
        getTextureId: () => number;
    }) => void;

    // 858 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 858 obf: bootstrap.bgr.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('932 ');
        }

        let var2: typeof arg0.field_33;
        let var3:
            | {
                  // 858 obf: bootstrap._kfv
                  decRefCount: () => void;

                  // 858 obf: bootstrap._kfu
                  incRefCount: () => void;

                  // 858 obf: bootstrap._euj
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_339: EffectId.field_324 });
        var2 = arg0.field_33;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_204 = (): void => {};

        this.method_284 = (arg0): void => {
            if (var3 !== undefined) {
                var3.decRefCount();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.incRefCount();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_324, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_128, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_324, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_128, var2_2);
            }
        };
    }
}
