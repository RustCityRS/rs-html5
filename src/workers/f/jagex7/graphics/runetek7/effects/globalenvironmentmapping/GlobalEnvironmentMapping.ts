import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: f.dww.a
// 854 obf: f.dww
export class GlobalEnvironmentMapping extends Effect {
    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._doj
    readonly method_5664: (arg0: {
        // 854 obf: f._qcs
        decRefCount: () => void;

        // 854 obf: f._qcr
        incRefCount: () => void;

        // 854 obf: f._gbs
        getTextureId: () => number;
    }) => void;

    // 854 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: f.dww.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7384 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_7384;
        let var3:
            | {
                  // 854 obf: f._qcs
                  decRefCount: () => void;

                  // 854 obf: f._qcr
                  incRefCount: () => void;

                  // 854 obf: f._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_7406: EffectId.field_7401 });
        var2 = arg0.field_7384;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_5524 = (): void => {};

        this.method_5664 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_7401, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7243, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_7401, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7243, var2_2);
            }
        };
    }
}
