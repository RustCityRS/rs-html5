import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 789 obf: e.dww.a
// 789 obf: e.dww
export class GlobalEnvironmentMapping extends Effect {
    // 789 obf: e._cjr
    override readonly clearInner: () => void;

    // 789 obf: e._cjs
    readonly method_5384: () => void;

    // 789 obf: e._doj
    readonly method_5525: (arg0: {
        // 789 obf: e._qcs
        decRefCount: () => void;

        // 789 obf: e._qcr
        incRefCount: () => void;

        // 789 obf: e._gbs
        getTextureId: () => number;
    }) => void;

    // 789 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 789 obf: e.dww.<init>
    constructor(arg0: {
        // 789 obf: e._bi
        field_7184: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7184 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_7184;
        let var3:
            | {
                  // 789 obf: e._qcs
                  decRefCount: () => void;

                  // 789 obf: e._qcr
                  incRefCount: () => void;

                  // 789 obf: e._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_7206: EffectId.field_7201 });
        var2 = arg0.field_7184;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_5384 = (): void => {};

        this.method_5525 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_7201, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7042, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_7201, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7042, var2_2);
            }
        };
    }
}
