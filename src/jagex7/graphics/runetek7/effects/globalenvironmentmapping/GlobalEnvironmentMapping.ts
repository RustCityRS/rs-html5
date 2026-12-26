import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: bootstrap.oj.a
// 831 obf: bootstrap.oj
export class GlobalEnvironmentMapping extends Effect {
    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._czf
    readonly method_547: (arg0: {
        // 831 obf: bootstrap._khr
        method_418: () => void;

        // 831 obf: bootstrap._khq
        method_417: () => void;

        // 831 obf: bootstrap._eyh
        method_442: () => number;
    }) => void;

    // 831 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 831 obf: bootstrap.oj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('68 ');
        }

        let var2: typeof arg0.field_936;
        let var3:
            | {
                  // 831 obf: bootstrap._khr
                  method_418: () => void;

                  // 831 obf: bootstrap._khq
                  method_417: () => void;

                  // 831 obf: bootstrap._eyh
                  method_442: () => number;
              }
            | undefined = undefined;
        super({ field_934: EffectId.field_647 });
        var2 = arg0.field_936;

        this.clearInner = (): void => {
            var3 = undefined;
        };

        this.method_363 = (): void => {};

        this.method_547 = (arg0): void => {
            if (var3 !== undefined) {
                var3.method_418();
            }
            var3 = arg0;
            if (var3 !== undefined) {
                var3.method_417();
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var3 !== undefined) {
                const var1_2: unknown = var2.bindTexture(TextureUnits.field_647, var3.method_442(), var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_364(ShaderElement.field_754, var1_2);
            } else {
                const var2_2: unknown = var2.bindTexture(TextureUnits.field_647, undefined, var2.gl.TEXTURE_CUBE_MAP);
                arg0.method_364(ShaderElement.field_754, var2_2);
            }
        };
    }
}
