import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 858 obf: bootstrap.wr.a
// 858 obf: bootstrap.wr
export class DepthOfFieldEffect extends Effect {
    // 858 obf: bootstrap._ihe
    readonly method_292: () => number;

    // 858 obf: bootstrap._ihg
    readonly method_293: () => number;

    // 858 obf: bootstrap._ihi
    readonly method_294: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._ihj
    readonly method_295: () => Framebuffer | null;

    // 858 obf: bootstrap._ihk
    readonly method_296: () => number;

    // 858 obf: bootstrap._ihl
    readonly method_297: (arg0: number) => void;

    // 858 obf: bootstrap._ihn
    readonly method_298: () => number;

    // 858 obf: bootstrap._iho
    readonly method_299: (arg0: number) => void;

    // 858 obf: bootstrap._ihq
    readonly method_300: () => number;

    // 858 obf: bootstrap._ihr
    readonly method_301: (arg0: number) => void;

    // 858 obf: bootstrap._ihs
    readonly method_302: () => number;

    // 858 obf: bootstrap._ihu
    readonly method_303: (arg0: number) => void;

    // 858 obf: bootstrap._ihw
    readonly method_304: () => number;

    // 858 obf: bootstrap._ihx
    readonly method_305: (arg0: number) => void;

    // 858 obf: bootstrap._ihz
    readonly method_306: () => boolean;

    // 858 obf: bootstrap._dor
    readonly method_202: () => unknown;

    // 858 obf: bootstrap._dos
    readonly method_203: (arg0: unknown) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._doe
    override readonly method_182: (arg0: {
        // 858 obf: bootstrap._iia
        field_392: unknown;
    }) => void;

    // 858 obf: bootstrap._dog
    override readonly method_184: (arg0?: unknown) => void;

    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._dou
    readonly perform: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 858 obf: bootstrap.wr.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: typeof RT7Core;
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1144 ');
        }

        let method_6294: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_6295: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_339: EffectId.field_249 });
        var4 = arg0.field_33;

        let var6 = -1;
        let var7 = -1;
        this.method_292 = (): number => {
            return var6;
        };

        this.method_293 = (): number => {
            return var7;
        };
        let var8: Framebuffer | null = null;
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: unknown = undefined;
        const var12 = new Float32Array(1);
        var12[0] = 1e4;
        const var13 = new Float32Array(4);
        var13[0] = 2e3;
        var13[1] = 8e3;
        var13[2] = 2e3;
        var13[3] = 8e3;
        this.method_294 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.getDepthTexture();
            if (var1 === undefined) {
                var1 = var8.getColorTexture();
            }
            return var1;
        };

        this.method_295 = () => {
            return var8;
        };

        this.method_296 = (): number => {
            return var12[0];
        };

        this.method_297 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_298 = (): number => {
            return var13[0];
        };

        this.method_299 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_300 = (): number => {
            return var13[1];
        };

        this.method_301 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_302 = (): number => {
            return var13[2];
        };

        this.method_303 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_304 = (): number => {
            return var13[3];
        };

        this.method_305 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_306 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_202 = () => {
            return var19.isEnabled(EffectType.DEPTH_OF_FIELD);
        };

        this.method_203 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.DEPTH_OF_FIELD);
            } else {
                var19.disable(EffectType.DEPTH_OF_FIELD);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
        };

        const method_6293 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.disableInner();
                if (var4.isDepthTextureSupported()) {
                    var19.enable(EffectType.field_219);
                } else {
                    var19.disable(EffectType.field_219);
                }
                var8 = var4.method_193(var6, var7, true, false, false);
                var8.incRefCount();
                var9 = var4.method_193(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.incRefCount();
                var10 = var4.method_193(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.incRefCount();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_182 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1145 ');
            }
            method_6293(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.setViewport(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_392;
            if (var4.isDepthTextureSupported()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_184 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1146 ');
            }
            if (var4.isDepthTextureSupported()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.decRefCount();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_204 = (): void => {
            var18 = false;
        };

        this.perform = function perform(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.enableDepth();
            method_6294(arg0, var9, 1 / arg0.getWidth(), 0);
            method_6294(var9!.getColorTexture()!, var10, 0, 1 / var9!.getColorTexture()!.getHeight());
            method_6295(arg0, var10!.getColorTexture()!, this.method_294()!, arg1);
            var4.disableDepth();
        };

        method_6294 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_298.id, undefined);
            ShaderManager.bindShader(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_6296 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_6296)(var1, arg1, var14);
            var4.method_194();
        };

        method_6295 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_249.id, var19);
            ShaderManager.bindShader(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_326, arg1.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uWobbleTexture.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.COLOUR_REMAP_1, arg2.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.sColourRemapTex1.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_175(ShaderElement.field_101.id)!, false, var11);
            }
            gl.uniform1f(var1.method_175(ShaderElement.field_186.id)!, var12[0]);
            gl.uniform4f(var1.method_175(ShaderElement.field_187.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_6296 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_6296)(var1, arg3, var14);
            var4.method_194();
        };

        const method_6296 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var17 === undefined) {
                    var17 = new ScreenQuad(var4);
                }
                const var3 = var6;
                const var4_2 = var7;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4_2)) {
                    arg3[1] = var4_2 - (arg3[1] + arg3[3]);
                    const var5 = arg3[0] / var3;
                    const var6_2 = arg3[1] / var4_2;
                    const var7_2 = (arg3[0] + arg3[2]) / var3;
                    const var8 = (arg3[1] + arg3[3]) / var4_2;
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3], var5, var6_2, var7_2, var8);
                } else {
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var17.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var4.setBlendState(false);
            const gl = var4.gl!;
            gl.uniformMatrix4fv(arg0.method_175(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
