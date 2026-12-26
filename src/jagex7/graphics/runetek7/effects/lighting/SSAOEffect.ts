import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 858 obf: bootstrap.ey.a
// 858 obf: bootstrap.ey
export class SSAOEffect extends Effect {
    // 858 obf: bootstrap._kfy
    readonly method_195: () => number;

    // 858 obf: bootstrap._kfz
    readonly method_196: () => number;

    // 858 obf: bootstrap._kga
    readonly method_197: () => unknown;

    // 858 obf: bootstrap._kgc
    readonly method_198: () => { getColorTexture: () => Texture2D | undefined; incRefCount: () => void; decRefCount: () => void } | null;

    // 858 obf: bootstrap._kge
    readonly method_199: () => unknown;

    // 858 obf: bootstrap._kgf
    readonly method_200: () => unknown;

    // 858 obf: bootstrap._kgg
    readonly method_201: () => boolean;

    // 858 obf: bootstrap._dor
    readonly method_202: () => unknown;

    // 858 obf: bootstrap._dos
    readonly method_203: (arg0: unknown) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._doe
    override readonly method_182: () => void;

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
    readonly perform: (
        arg0: {
            // 858 obf: bootstrap._euj
            getTextureId: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 858 obf: bootstrap.ey.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_194: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1204 ');
        }

        let method_6274: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_6275: (
            arg0: {
                // 858 obf: bootstrap._euj
                getTextureId: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_6276: (
            arg0: {
                // 858 obf: bootstrap._euj
                getTextureId: () => unknown;
            },
            arg1: Texture2D,
            arg2: unknown
        ) => void;

        let var5: typeof arg0.field_33;
        let var6 = 0;
        super({ field_339: EffectId.field_209 });
        var5 = arg0.field_33;

        let var7 = -1;
        let var8 = -1;
        this.method_195 = (): number => {
            return var7;
        };

        this.method_196 = (): number => {
            return var8;
        };
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: Framebuffer | null = null;
        let var12: Framebuffer | null = null;
        let var13: Texture2D | null = null;
        this.method_197 = () => {
            if (var9 === null) {
                return null;
            }
            return var9.getColorTexture();
        };

        this.method_198 = () => var9;

        this.method_199 = () => {
            if (var10 === null) {
                return null;
            }
            return var10.getColorTexture();
        };

        this.method_200 = () => {
            if (var11 === null) {
                return null;
            }
            return var11.getColorTexture();
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_201 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_202 = () => {
            return var19.isEnabled(EffectType.SSAO);
        };

        this.method_203 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.SSAO);
            } else {
                var19.disable(EffectType.SSAO);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
        };

        const method_6273 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3 = var9 === null || var10 === null || var11 === null || var12 === null;
            if (var7 !== var1 || var8 !== var2) {
                var7 = var1;
                var8 = var2;
                var3 = true;
            }
            if (var3) {
                this.disableInner();
                var9 = var5.method_193(var7, var8, true, false, true);
                var9.incRefCount();
                var10 = var5.method_193(var7, var8, true, false, false);
                var10.incRefCount();
                var11 = var5.method_193(var7 * 0.75, var8 * 0.75, true, false, false);
                var11.incRefCount();
                var12 = var5.method_193(var7 * 0.75, var8 * 0.75, true, false, false);
                var12.incRefCount();
                var14 = mat4.ortho(0, var7, 0, var8, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var5);
                }
                var16.set(0, 0, var7, var8);
            }
            if (var13 === null) {
                const var4_2 = new Uint8Array(65536);
                const var5_2 = vec3.create();
                for (let var6 = 0; var6 < 16384; var6++) {
                    var5_2[0] = Math.random();
                    var5_2[1] = Math.random();
                    var5_2[2] = Math.random();
                    vec3.normalize(var5_2);
                    var4_2[var6 * 4 + 0] = var5_2[0] * 255;
                    var4_2[var6 * 4 + 1] = var5_2[1] * 255;
                    var4_2[var6 * 4 + 2] = var5_2[2] * 255;
                    var4_2[var6 * 4 + 3] = 255;
                }
                var13 = new (
                    Texture2D as (new (arg0: typeof var5, arg1: number, arg2: number, arg3: typeof var4_2, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(var5, 128, 128, var4_2, false);
                var13.uploadState(var5.gl.REPEAT);
            }
        };

        this.method_182 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1205 ');
            }
            method_6273(var5.viewportWidth, var5.viewportHeight);
            var5.bindOnscreenFramebuffer(var9);
            var5.setViewport(0, 0, var7, var8);
            var5.gl.clearColor(0, 0, 0, 0);
            var5.gl.clear(var5.gl.COLOR_BUFFER_BIT);
            var5.gl.depthFunc(var5.gl.LEQUAL);
            var18 = true;
        };

        this.method_184 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1206 ');
            }
            var5.gl.depthFunc(var5.gl.LESS);
            var5.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var9 !== null) {
                var9.decRefCount();
                var9 = null;
                var10!.decRefCount();
                var10 = null;
                var11!.decRefCount();
                var11 = null;
                var12!.decRefCount();
                var12 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_204 = (): void => {
            var18 = false;
        };

        this.perform = (arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void => {
            var5.enableDepth();
            method_6274(var9!.getColorTexture() as Texture2D, var10);
            method_6275(
                var10!.getColorTexture() as {
                    // 858 obf: bootstrap._euj
                    getTextureId: () => unknown;
                },
                var11,
                1 / var10!.getColorTexture()!.getWidth(),
                0
            );
            method_6275(
                var11!.getColorTexture() as {
                    // 858 obf: bootstrap._euj
                    getTextureId: () => unknown;
                },
                var12,
                0,
                1 / var11!.getColorTexture()!.getHeight()
            );
            method_6276(arg0, var12!.getColorTexture()!, arg1);
            var5.disableDepth();
        };

        method_6274 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => Texture2D | undefined; incRefCount: () => void; decRefCount: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_209.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_325, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var5.bindTexture(TextureUnits.field_326, var13!.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_175(ShaderElement.uWobbleTexture.id)!, var3);
            const var4 = 1 / Math.max(arg0.getWidth(), arg0.getHeight());
            var5.gl.uniform1f(var1.method_175(ShaderElement.field_118.id)!, var4);
            (method_6277 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_6277)(var1, arg1, var14);
            var5.method_194();
        };

        method_6275 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_298.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_325, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            var5.gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_6277 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_6277)(var1, arg1, var14);
            var5.method_194();
        };

        method_6276 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_310.id, var19);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_325, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var5.bindTexture(TextureUnits.field_326, arg1.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_175(ShaderElement.uWobbleTexture.id)!, var3);
            (method_6277 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14) => void) & typeof method_6277)(var1, arg2, var14);
            var5.method_194();
        };

        const method_6277 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(
                arg1 as { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
            );
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var17 === undefined) {
                    var17 = new ScreenQuad(var5);
                }
                const var3 = var7;
                const var4 = var8;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7_2 = (arg3[0] + arg3[2]) / var3;
                    const var8_2 = (arg3[1] + arg3[3]) / var4;
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7_2, var8_2);
                } else {
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var17.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var5.setBlendState(false);
            var5.gl.uniformMatrix4fv(arg0.method_175(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
