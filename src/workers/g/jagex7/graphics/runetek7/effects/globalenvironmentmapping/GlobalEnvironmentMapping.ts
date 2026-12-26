import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: g.few.a
// 783 obf: g.few
export class GlobalEnvironmentMapping extends Effect {
    // 783 obf: g._cjr
    override readonly clearInner: () => void;

    // 783 obf: g._cjs
    readonly method_6332: () => void;

    // 783 obf: g._doj
    readonly method_6371: (arg0: {
        // 783 obf: g._qcs
        decRefCount: () => void;

        // 783 obf: g._qcr
        incRefCount: () => void;

        // 783 obf: g._gbs
        getTextureId: () => number;
    }) => void;

    // 783 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: g.few.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8390 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8390;
        let var3:
            | {
                  // 783 obf: g._qcs
                  decRefCount: () => void;

                  // 783 obf: g._qcr
                  incRefCount: () => void;

                  // 783 obf: g._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8532: EffectId.field_8385 });
        var2 = arg0.field_8390;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6332 = (): void => {};

        this.method_6371 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8385, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8259, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8385, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8259, var2_2);
            }
        };
    }
}
