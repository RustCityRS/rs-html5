import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { BloomQuality } from './BloomQuality';

// 858 obf: bootstrap.rz.a
// 858 obf: bootstrap.rz
export class BloomEffect extends Effect {
    // 858 obf: bootstrap._pwz
    readonly method_417: (arg0: number) => void;

    // 858 obf: bootstrap._pxb
    readonly method_418: (arg0?: unknown) => boolean;

    // 858 obf: bootstrap._pxc
    readonly method_419: (arg0: boolean) => void;

    // 858 obf: bootstrap._pxd
    readonly method_420: (arg0?: unknown) => number[];

    // 858 obf: bootstrap._pxe
    readonly method_421: (arg0: number[]) => void;

    // 858 obf: bootstrap._pxg
    readonly method_422: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._pxh
    readonly method_423: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._pxj
    readonly method_424: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._pxl
    readonly method_425: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._pxn
    readonly method_426: (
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

    // 858 obf: bootstrap._dou
    readonly perform: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 858 obf: bootstrap.rz.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: typeof RT7Core;
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1563 ');
        }

        let method_6334: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: number[];
                // 858 obf: bootstrap._eml
                field_74: number;
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emk
                field_357: number[];
                // 858 obf: bootstrap._emm
                field_359: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_6335: (
            arg0: {
                // 858 obf: bootstrap._emg
                field_335: number[];
                // 858 obf: bootstrap._eml
                field_74: number;
                // 858 obf: bootstrap._emi
                field_358: number;
                // 858 obf: bootstrap._emk
                field_357: number[];
                // 858 obf: bootstrap._emm
                field_359: number[];
            },
            arg1: number
        ) => boolean;
        let method_6337: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_6338: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_6339: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_6340: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_339: EffectId.field_345 });
        var8 = arg0.field_33;

        const var10 = [1, 1, 1];
        const var11 = {
            field_335: var10,
            field_358: -1,
            field_357: var10,
            field_74: -1,
            field_359: var10
        };
        const var12 = [
            [0.5, 0.25, 0.125, 0.125],
            [0.5, 0, 0.25, 0.25],
            [1, 0.5, 0.5, 0.5],
            [1, 1, 1, 1],
            [1, 1, 1, 1]
        ];
        let var13 = -1;
        let var14 = -1;
        let var15: number = BloomQuality.ULTRA$0;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_417 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_418 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_419 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_420 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_421 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_422 = () => {
            if (var17 !== null) {
                return var17.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_423 = () => {
            if (var18 !== null) {
                return var18.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_424 = () => {
            if (var19 !== null) {
                return var19.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_425 = () => {
            if (var20 !== null) {
                return var20.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_426 = (arg0, arg1: number): void => {
            method_6334(var11, arg0.slice(0), arg1);
        };

        method_6334 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_335 = arg1;
                arg0.field_74 = -1;
                arg0.field_358 = -1;
                arg0.field_357 = arg1;
                arg0.field_359 = arg1;
            } else {
                arg0.field_357 = arg0.field_335.slice(0);
                arg0.field_358 = var9;
                arg0.field_359 = arg1;
                arg0.field_74 = var9 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var9 = arg0;
            method_6335(var11, var9);
        };

        method_6335 = (arg0, arg1: number) => {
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
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.decRefCount();
                var17 = null;
            }
            if (var18 !== null) {
                var18.decRefCount();
                var18 = null;
            }
            if (var19 !== null) {
                var19.decRefCount();
                var19 = null;
            }
            if (var20 !== null) {
                var20.decRefCount();
                var20 = null;
            }
            if (var24 !== undefined) {
                var24.releaseResources();
                var24 = undefined;
            }
            if (var25 !== undefined) {
                var25.releaseResources();
                var25 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_204 = (): void => {};

        const method_6336 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.disableInner();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.MEDIUM) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.ULTRA$0) {
                    var5 = var12[3];
                }

                var17 = var8.method_193(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.incRefCount();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_193(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.incRefCount();
                }
                var19 = var8.method_193(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.incRefCount();
                var20 = var8.method_193(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.incRefCount();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.perform = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_6336(var1, var2);
            var8.enableDepth();
            method_6337(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_6338(
                    var17!.getColorTexture()!,
                    var18,
                    1 / var17!.getColorTexture()!.getWidth(),
                    1 / var17!.getColorTexture()!.getHeight()
                );
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_6339(var3_2!.getColorTexture()!, var19, 1 / var3_2!.getColorTexture()!.getWidth(), 0);
            method_6339(var19!.getColorTexture()!, var20, 0, 1 / var19!.getColorTexture()!.getWidth());
            method_6340(var20!.getColorTexture()!, arg0, arg1, arg2, arg3);
            var8.disableDepth();
        };

        method_6337 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_300.id, undefined);
            ShaderManager.bindShader(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            gl.uniform1f(var1.method_175(ShaderElement.field_129.id)!, var11.field_335[0]);
            (method_6341 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_6341)(var1, arg1, var22);
            var8.method_194();
        };

        method_6338 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_302.id, undefined);
            ShaderManager.bindShader(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_6341 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_6341)(var1, arg1, var22);
            var8.method_194();
        };

        method_6339 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 858 obf: bootstrap._uqw
                method_175: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.ULTRA$0) {
                var1 = ShaderManager.getShader(ShaderType.field_299.id, undefined) as {
                    // 858 obf: bootstrap._uqw
                    method_175: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_298.id, undefined) as {
                    // 858 obf: bootstrap._uqw
                    method_175: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.bindShader as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.bindShader)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id), var2);
            gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id), arg2, arg3);
            (method_6341 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_6341)(var1, arg1, var22);
            var8.method_194();
        };

        method_6340 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_301.id, undefined);
            ShaderManager.bindShader(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_326, arg1.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uWobbleTexture.id)!, var2);
            gl.uniform1f(var1.method_175(ShaderElement.field_130.id)!, var11.field_335[1]);
            gl.uniform1f(var1.method_175(ShaderElement.field_131.id)!, var11.field_335[2]);
            (
                method_6341 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_6341
            )(var1, arg2, var22, arg3, arg4);
            var8.method_194();
        };

        const method_6341 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var25 === undefined) {
                    var25 = new ScreenQuad(var8);
                }
                const var3 = var13;
                const var4 = var14;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3;
                    const var8_2 = (arg3[1] + arg3[3]) / var4;
                    var25.set(arg4[0], arg4[1], arg4[2], arg4[3], var5, var6, var7, var8_2);
                } else {
                    var25.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var25.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var23);
            } else {
                var24!.bind();
            }
            var8.setBlendState(false);
            const gl = var8.gl!;
            gl.uniformMatrix4fv(arg0.method_175(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
