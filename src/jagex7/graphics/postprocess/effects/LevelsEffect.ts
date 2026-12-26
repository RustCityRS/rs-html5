import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 780 obf: bootstrap.ei.b
// 780 obf: bootstrap.ei
export class LevelsEffect extends Effect {
    // 780 obf: bootstrap._wdf
    readonly method_720: (
        arg0: {
            // 780 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._eld
    override readonly method_173: () => boolean;

    // 780 obf: bootstrap._dpb
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 780 obf: bootstrap.ei.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('1533 ');
        }

        let method_7421: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7422: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_397: EffectId.field_389 });
        var4 = arg0.field_266;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_279: var6,
            field_821: -1,
            field_820: var6,
            field_823: -1,
            field_822: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_720 = (arg0, arg1: number): void => {
            method_7421(var7, arg0.slice(0), arg1);
        };

        method_7421 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_279 = arg1;
            } else {
                arg0.field_820 = arg0.field_279.slice(0);
                arg0.field_821 = var5;
                arg0.field_822 = arg1;
                arg0.field_823 = var5 + arg2;
            }
        };

        this.method_567 = (arg0: number): void => {
            var5 = arg0;
            method_7422(var7, var5);
        };

        method_7422 = (arg0, arg1: number) => {
            if (arg0.field_823 >= arg1) {
                const var1 = (arg1 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
                for (let var2 = 0; var2 < arg0.field_820.length; var2++) {
                    arg0.field_279[var2] = arg0.field_820[var2] + var1 * (arg0.field_822[var2] - arg0.field_820[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
            if (var12 !== undefined) {
                var12.releaseResources();
                var12 = undefined;
            }
            if (var13 !== undefined) {
                var13.releaseResources();
                var13 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_264 = (): void => {};

        this.method_173 = (): boolean => {
            const var1 = var7.field_279;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_7423 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var8 !== var1 || var9 !== var2) {
                var8 = var1;
                var9 = var2;
                var10 = mat4.ortho(0, var8, 0, var9, 0.1, 5e3, var10);
                if (var12 === undefined) {
                    var12 = new ScreenQuad(var4);
                }
                var12.set(0, 0, var8, var9);
            } else if (var12 === undefined) {
                var12 = new ScreenQuad(var4);
                var12.set(0, 0, var8, var9);
            }
        };

        this.method_505 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7423(var1, var2);
            var4.method_569();
            const var3 = var7.field_279;
            const var4_2 = ShaderManager.method_555(ShaderType.field_389.id, undefined);
            ShaderManager.method_564(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_149(ShaderElement.field_110.id)!, var5);
            gl.uniform1f(var4_2.method_149(ShaderElement.field_116.id)!, var3[0]);
            gl.uniform4f(var4_2.method_149(ShaderElement.field_117.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.method_572(0, 0, var6, var7_2);
            let var8 = var10;
            if (arg3 !== undefined) {
                if (var13 === undefined) {
                    var13 = new ScreenQuad(var4);
                }
                arg3[1] = var7_2 - (arg3[1] + arg3[3]);

                if (arg2 !== undefined && (arg2[0] !== 0 || arg2[1] !== 0 || arg2[2] !== var1 || arg2[3] !== var2)) {
                    arg2[1] = var2 - (arg2[1] + arg2[3]);
                    const var9 = arg2[0] / var1;
                    const var10_2 = arg2[1] / var2;
                    const var11_2 = (arg2[0] + arg2[2]) / var1;
                    const var12_2 = (arg2[1] + arg2[3]) / var2;
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3], var9, var10_2, var11_2, var12_2);
                } else {
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3]);
                }
                var13.bind();
                var8 = mat4.ortho(0, var6, 0, var7_2, 0.1, 5e3, var11);
            } else {
                var12!.bind();
            }
            var4.setBlendState(false);
            (gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var8) => void) & typeof gl.uniformMatrix4fv)(
                var4_2.method_149(ShaderElement.field_63.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.method_151(ShaderElement.field_182.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_151(ShaderElement.field_189.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_570();
        };
    }
}
