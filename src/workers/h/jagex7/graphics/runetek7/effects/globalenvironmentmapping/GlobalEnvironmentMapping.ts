import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: h.few.a
// 855 obf: h.few
export class GlobalEnvironmentMapping extends Effect {
    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._doj
    readonly method_6599: (arg0: {
        // 855 obf: h._qcs
        decRefCount: () => void;

        // 855 obf: h._qcr
        incRefCount: () => void;

        // 855 obf: h._gbs
        getTextureId: () => number;
    }) => void;

    // 855 obf: h.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: h.few.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8698 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8698;
        let var3:
            | {
                  // 855 obf: h._qcs
                  decRefCount: () => void;

                  // 855 obf: h._qcr
                  incRefCount: () => void;

                  // 855 obf: h._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8840: EffectId.field_8693 });
        var2 = arg0.field_8698;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6560 = (): void => {};

        this.method_6599 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8693, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8567, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8693, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8567, var2_2);
            }
        };
    }
}
