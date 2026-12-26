import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 854 obf: g.few.a
// 854 obf: g.few
export class GlobalEnvironmentMapping extends Effect {
    // 854 obf: g._cjr
    override readonly clearInner: () => void;

    // 854 obf: g._cjs
    readonly method_6555: () => void;

    // 854 obf: g._doj
    readonly method_6594: (arg0: {
        // 854 obf: g._qcs
        decRefCount: () => void;

        // 854 obf: g._qcr
        incRefCount: () => void;

        // 854 obf: g._gbs
        getTextureId: () => number;
    }) => void;

    // 854 obf: g.bind
    readonly bind: (arg0: GLProgram) => void;

    // 854 obf: g.few.<init>
    constructor(arg0: {
        // 854 obf: g._bi
        field_8704: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8704 === undefined) {
            throw new Error('2395 ');
        }

        let var2: typeof arg0.field_8704;
        let var3:
            | {
                  // 854 obf: g._qcs
                  decRefCount: () => void;

                  // 854 obf: g._qcr
                  incRefCount: () => void;

                  // 854 obf: g._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_8846: EffectId.field_8699 });
        var2 = arg0.field_8704;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_6555 = (): void => {};

        this.method_6594 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_8699, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8574, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_8699, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_8574, var2_2);
            }
        };
    }
}
