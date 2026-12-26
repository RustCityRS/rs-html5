import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 858 obf: f.dww.a
// 858 obf: f.dww
export class GlobalEnvironmentMapping extends Effect {
    // 858 obf: f._cjr
    override readonly clearInner: () => void;

    // 858 obf: f._cjs
    readonly method_4332: () => void;

    // 858 obf: f._doj
    readonly method_4473: (arg0: {
        // 858 obf: f._qcs
        decRefCount: () => void;

        // 858 obf: f._qcr
        incRefCount: () => void;

        // 858 obf: f._gbs
        getTextureId: () => number;
    }) => void;

    // 858 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 858 obf: f.dww.<init>
    constructor(arg0: {
        // 858 obf: f._bi
        field_5656: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_5656 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_5656;
        let var3:
            | {
                  // 858 obf: f._qcs
                  decRefCount: () => void;

                  // 858 obf: f._qcr
                  incRefCount: () => void;

                  // 858 obf: f._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_5678: EffectId.field_5673 });
        var2 = arg0.field_5656;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_4332 = (): void => {};

        this.method_4473 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_5673, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_5514, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_5673, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_5514, var2_2);
            }
        };
    }
}
