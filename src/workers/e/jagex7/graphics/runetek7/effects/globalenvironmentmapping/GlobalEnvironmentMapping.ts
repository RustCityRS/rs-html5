import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: e.dww.a
// 780 obf: e.dww
export class GlobalEnvironmentMapping extends Effect {
    // 780 obf: e._cjr
    override readonly clearInner: () => void;

    // 780 obf: e._cjs
    readonly method_5272: () => void;

    // 780 obf: e._doj
    readonly method_5412: (arg0: {
        // 780 obf: e._qcs
        decRefCount: () => void;

        // 780 obf: e._qcr
        incRefCount: () => void;

        // 780 obf: e._gbs
        getTextureId: () => number;
    }) => void;

    // 780 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: e.dww.<init>
    constructor(arg0: {
        // 780 obf: e._bi
        field_7040: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7040 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_7040;
        let var3:
            | {
                  // 780 obf: e._qcs
                  decRefCount: () => void;

                  // 780 obf: e._qcr
                  incRefCount: () => void;

                  // 780 obf: e._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_7062: EffectId.field_7057 });
        var2 = arg0.field_7040;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_5272 = (): void => {};

        this.method_5412 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_7057, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_6901, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_7057, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_6901, var2_2);
            }
        };
    }
}
