import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: e.dww.a
// 783 obf: e.dww
export class GlobalEnvironmentMapping extends Effect {
    // 783 obf: e._cjr
    override readonly clearInner: () => void;

    // 783 obf: e._cjs
    readonly method_5302: () => void;

    // 783 obf: e._doj
    readonly method_5441: (arg0: {
        // 783 obf: e._qcs
        decRefCount: () => void;

        // 783 obf: e._qcr
        incRefCount: () => void;

        // 783 obf: e._gbs
        getTextureId: () => number;
    }) => void;

    // 783 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: e.dww.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7069 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_7069;
        let var3:
            | {
                  // 783 obf: e._qcs
                  decRefCount: () => void;

                  // 783 obf: e._qcr
                  incRefCount: () => void;

                  // 783 obf: e._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_7091: EffectId.field_7086 });
        var2 = arg0.field_7069;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_5302 = (): void => {};

        this.method_5441 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_7086, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_6928, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_7086, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_6928, var2_2);
            }
        };
    }
}
