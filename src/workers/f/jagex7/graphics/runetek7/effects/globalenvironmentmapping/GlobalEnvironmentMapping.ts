import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: f.few.a
// 831 obf: f.few
export class GlobalEnvironmentMapping extends Effect {
    // 831 obf: f._cjr
    override readonly clearInner: () => void;

    // 831 obf: f._cjs
    readonly method_6548: () => void;

    // 831 obf: f._doj
    readonly method_6587: (arg0: {
        // 831 obf: f._qcs
        decRefCount: () => void;

        // 831 obf: f._qcr
        incRefCount: () => void;

        // 831 obf: f._gbs
        getTextureId: () => number;
    }) => void;

    // 831 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: f.few.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8768 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8768;
        let var3:
            | {
                  // 831 obf: f._qcs
                  decRefCount: () => void;

                  // 831 obf: f._qcr
                  incRefCount: () => void;

                  // 831 obf: f._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8910: EffectId.field_8765 });
        var2 = arg0.field_8768;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6548 = (): void => {};

        this.method_6587 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8765, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8639, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8765, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8639, var2_2);
            }
        };
    }
}
