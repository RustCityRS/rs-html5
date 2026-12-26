import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: d.dww.a
// 831 obf: d.dww
export class GlobalEnvironmentMapping extends Effect {
    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._doj
    readonly method_5653: (arg0: {
        // 831 obf: d._qcs
        decRefCount: () => void;

        // 831 obf: d._qcr
        incRefCount: () => void;

        // 831 obf: d._gbs
        getTextureId: () => number;
    }) => void;

    // 831 obf: d.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: d.dww.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('1671 ');
        }

        let var2: typeof arg0.field_7452;
        let var3:
            | {
                  // 831 obf: d._qcs
                  decRefCount: () => void;

                  // 831 obf: d._qcr
                  incRefCount: () => void;

                  // 831 obf: d._gbs
                  getTextureId: () => number;
              }
            | undefined = undefined;
        super({ field_7473: EffectId.field_7468 });
        var2 = arg0.field_7452;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_5514 = (): void => {};

        this.method_5653 = (arg0): void => {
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
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_7468, var3.getTextureId(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7310, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_7468, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.setUniform(ShaderElement.field_7310, var2_2);
            }
        };
    }
}
