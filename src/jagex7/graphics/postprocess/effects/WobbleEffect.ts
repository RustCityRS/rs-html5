import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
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

// 858 obf: bootstrap.bai.a
// 858 obf: bootstrap.bai
export class WobbleEffect extends Effect {
    // 858 obf: bootstrap._dok
    readonly method_231: () => number;

    // 858 obf: bootstrap._dol
    readonly method_232: () => number;

    // 858 obf: bootstrap._don
    readonly method_233: () => Texture2D | null | undefined;

    // 858 obf: bootstrap._dop
    readonly method_234: () => Framebuffer | null;

    // 858 obf: bootstrap._doq
    readonly method_235: () => boolean;

    // 858 obf: bootstrap._dor
    readonly method_202: () => unknown;

    // 858 obf: bootstrap._dos
    readonly method_203: (arg0: unknown) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._doe
    override readonly method_182: (arg0?: unknown) => void;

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

    // 858 obf: bootstrap.bai.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: typeof RT7Core;
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('944 ');
        }

        let method_6287: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_339: EffectId.field_223 });
        var3 = arg0.field_33;

        let var5 = -1;
        let var6 = -1;
        this.method_231 = (): number => {
            return var5;
        };

        this.method_232 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_233 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.getColorTexture();
        };

        this.method_234 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_235 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_202 = () => {
            return var13.isEnabled(EffectType.DEBUG_WOBBLE);
        };

        this.method_203 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.DEBUG_WOBBLE);
            } else {
                var13.disable(EffectType.DEBUG_WOBBLE);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
        };

        const method_6286 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.disableInner();
                var7 = var3.method_193(var5, var6, false, false, false);
                var7.incRefCount();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_182 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('945 ');
            }
            method_6286(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.setViewport(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_184 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('946 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.decRefCount();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_204 = (): void => {
            var12 = false;
        };

        this.perform = function perform(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.enableDepth();
            method_6287(arg0, this.method_233()!, arg1);
            var3.disableDepth();
        };

        method_6287 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_223.id, var13);
            ShaderManager.bindShader(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_325, arg0.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_326, arg1.getTextureId(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_175(ShaderElement.uWobbleTexture.id)!, var3_2);
            gl.uniform1f(var1.method_175(ShaderElement.uTime.id)!, var4);
            (method_6288 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_6288)(var1, arg2, var8);
            var3.method_194();
        };

        const method_6288 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var11 === undefined) {
                    var11 = new ScreenQuad(var3);
                }
                const var3_2 = var5;
                const var4 = var6;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3_2 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3_2;
                    const var6_2 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3_2;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var11.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6_2, var7, var8);
                } else {
                    var11.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var11.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var9);
            } else {
                var10!.bind();
            }
            var3.setBlendState(false);
            const gl = var3.gl!;
            gl.uniformMatrix4fv(arg0.method_175(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
