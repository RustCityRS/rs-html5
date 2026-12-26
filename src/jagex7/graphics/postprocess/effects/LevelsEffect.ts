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

// 858 obf: bootstrap.bch.a
// 858 obf: bootstrap.bch
export class LevelsEffect extends Effect {
    // 858 obf: bootstrap._xxm
    readonly method_230: (
        arg0: {
            // 858 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._emx
    override readonly method_180: () => boolean;

    // 858 obf: bootstrap._dou
    readonly perform: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 858 obf: bootstrap.bch.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: typeof RT7Core;
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1822 ');
        }

        let method_6283: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: number[];
                // 858 obf: bootstrap._emk
                field_357: number[];
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emm
                field_359: number[];
                // 858 obf: bootstrap._eml
                field_74: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_6284: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: number[];
                // 858 obf: bootstrap._emk
                field_357: number[];
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emm
                field_359: number[];
                // 858 obf: bootstrap._eml
                field_74: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_339: EffectId.LEVELS });
        var4 = arg0.field_33;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_335: var6,
            field_358: -1,
            field_357: var6,
            field_74: -1,
            field_359: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_230 = (arg0, arg1: number): void => {
            method_6283(var7, arg0.slice(0), arg1);
        };

        method_6283 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_335 = arg1;
            } else {
                arg0.field_357 = arg0.field_335.slice(0);
                arg0.field_358 = var5;
                arg0.field_359 = arg1;
                arg0.field_74 = var5 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_6284(var7, var5);
        };

        method_6284 = (arg0, arg1: number) => {
            if (arg0.field_74 >= arg1) {
                const var1 = (arg1 - arg0.field_358) / (arg0.field_74 - arg0.field_358);
                for (let var2 = 0; var2 < arg0.field_357.length; var2++) {
                    arg0.field_335[var2] = arg0.field_357[var2] + var1 * (arg0.field_359[var2] - arg0.field_357[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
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

        this.method_204 = (): void => {};

        this.method_180 = (): boolean => {
            const var1 = var7.field_335;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_6285 = (arg0: number, arg1: number): void => {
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

        this.perform = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_6285(var1, var2);
            var4.enableDepth();
            const var3 = var7.field_335;
            const var4_2 = ShaderManager.getShader(ShaderType.LEVELS.id, undefined);
            ShaderManager.bindShader(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_175(ShaderElement.uColorTexture.id)!, var5);
            gl.uniform1f(var4_2.method_175(ShaderElement.field_132.id)!, var3[0]);
            gl.uniform4f(var4_2.method_175(ShaderElement.field_133.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.setViewport(0, 0, var6, var7_2);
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
                var4_2.method_175(ShaderElement.uProjectionMatrix.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.disableDepth();
        };
    }
}
