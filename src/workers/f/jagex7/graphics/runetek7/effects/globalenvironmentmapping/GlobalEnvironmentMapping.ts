import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: f.few.a
// 789 obf: f.few
export class GlobalEnvironmentMapping extends Effect {
    // 789 obf: f._cjr
    override readonly clearInner: () => void;

    // 789 obf: f._cjs
    readonly method_6416: () => void;

    // 789 obf: f._doj
    readonly method_6455: (arg0: {
        // 789 obf: f._qcs
        decRefCount: () => void;

        // 789 obf: f._qcr
        incRefCount: () => void;

        // 789 obf: f._gbs
        getTextureId: () => number;
    }) => void;

    // 789 obf: f.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: f.few.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8498 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8498;
        let var3:
            | {
                  // 789 obf: f._qcs
                  decRefCount: () => void;

                  // 789 obf: f._qcr
                  incRefCount: () => void;

                  // 789 obf: f._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8640: EffectId.field_8493 });
        var2 = arg0.field_8498;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6416 = (): void => {};

        this.method_6455 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8493, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8367, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8493, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8367, var2_2);
            }
        };
    }
}
