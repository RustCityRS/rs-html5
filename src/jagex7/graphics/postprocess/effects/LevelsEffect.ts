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

// 855 obf: bootstrap.bhv.a
// 855 obf: bootstrap.bhv
export class LevelsEffect extends Effect {
    // 855 obf: bootstrap._xya
    readonly method_498: (
        arg0: {
            // 855 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._emk
    override readonly method_374: () => boolean;

    // 855 obf: bootstrap._dnx
    readonly method_442: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 855 obf: bootstrap.bhv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: typeof RT7Core;
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('1747 ');
        }

        let method_7593: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: number[];
                // 855 obf: bootstrap._elv
                field_806: number[];
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: number[];
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7594: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: number[];
                // 855 obf: bootstrap._elv
                field_806: number[];
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: number[];
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_662: EffectId.field_722 });
        var4 = arg0.field_129;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_737: var6,
            field_807: -1,
            field_806: var6,
            field_809: -1,
            field_808: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_498 = (arg0, arg1: number): void => {
            method_7593(var7, arg0.slice(0), arg1);
        };

        method_7593 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_737 = arg1;
            } else {
                arg0.field_806 = arg0.field_737.slice(0);
                arg0.field_807 = var5;
                arg0.field_808 = arg1;
                arg0.field_809 = var5 + arg2;
            }
        };

        this.method_124 = (arg0: number): void => {
            var5 = arg0;
            method_7594(var7, var5);
        };

        method_7594 = (arg0, arg1: number) => {
            if (arg0.field_809 >= arg1) {
                const var1 = (arg1 - arg0.field_807) / (arg0.field_809 - arg0.field_807);
                for (let var2 = 0; var2 < arg0.field_806.length; var2++) {
                    arg0.field_737[var2] = arg0.field_806[var2] + var1 * (arg0.field_808[var2] - arg0.field_806[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_371 = (): void => {};

        this.method_372 = (): void => {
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

        this.method_441 = (): void => {};

        this.method_374 = (): boolean => {
            const var1 = var7.field_737;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_7595 = (arg0: number, arg1: number): void => {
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

        this.method_442 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7595(var1, var2);
            var4.method_429();
            const var3 = var7.field_737;
            const var4_2 = ShaderManager.method_391(ShaderType.field_722.id, undefined);
            ShaderManager.method_425(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_104, arg0.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_407(ShaderElement.field_218.id)!, var5);
            gl.uniform1f(var4_2.method_407(ShaderElement.field_224.id)!, var3[0]);
            gl.uniform4f(var4_2.method_407(ShaderElement.field_225.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.method_203(0, 0, var6, var7_2);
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
                var4_2.method_407(ShaderElement.field_171.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.method_409(ShaderElement.field_290.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_409(ShaderElement.field_297.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_430();
        };
    }
}
