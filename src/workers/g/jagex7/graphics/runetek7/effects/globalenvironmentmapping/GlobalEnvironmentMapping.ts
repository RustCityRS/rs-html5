import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 780 obf: g.few.a
// 780 obf: g.few
export class GlobalEnvironmentMapping extends Effect {
    // 780 obf: g._cjr
    override readonly clearInner: () => void;

    // 780 obf: g._cjs
    readonly method_6305: () => void;

    // 780 obf: g._doj
    readonly method_6344: (arg0: {
        // 780 obf: g._qcs
        decRefCount: () => void;

        // 780 obf: g._qcr
        incRefCount: () => void;

        // 780 obf: g._gbs
        getTextureId: () => number;
    }) => void;

    // 780 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 780 obf: g.few.<init>
    constructor(arg0: {
        // 780 obf: g._bi
        field_8362: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8362 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8362;
        let var3:
            | {
                  // 780 obf: g._qcs
                  decRefCount: () => void;

                  // 780 obf: g._qcr
                  incRefCount: () => void;

                  // 780 obf: g._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8504: EffectId.field_8357 });
        var2 = arg0.field_8362;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6305 = (): void => {};

        this.method_6344 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8357, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8231, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8357, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8231, var2_2);
            }
        };
    }
}
