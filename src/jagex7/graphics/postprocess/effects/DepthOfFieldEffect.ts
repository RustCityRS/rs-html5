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

// 822 obf: bootstrap.bil.a
// 822 obf: bootstrap.bil
export class DepthOfFieldEffect extends Effect {
    // 822 obf: bootstrap._idp
    readonly method_453: () => number;

    // 822 obf: bootstrap._idq
    readonly method_454: () => number;

    // 822 obf: bootstrap._idu
    readonly method_455: () => Texture2D | null | undefined;

    // 822 obf: bootstrap._idw
    readonly method_456: () => Framebuffer | null;

    // 822 obf: bootstrap._idy
    readonly method_457: () => number;

    // 822 obf: bootstrap._iea
    readonly method_458: (arg0: number) => void;

    // 822 obf: bootstrap._iec
    readonly method_459: () => number;

    // 822 obf: bootstrap._ied
    readonly method_460: (arg0: number) => void;

    // 822 obf: bootstrap._ief
    readonly method_461: () => number;

    // 822 obf: bootstrap._ieh
    readonly method_462: (arg0: number) => void;

    // 822 obf: bootstrap._iej
    readonly method_463: () => number;

    // 822 obf: bootstrap._iel
    readonly method_464: (arg0: number) => void;

    // 822 obf: bootstrap._iem
    readonly method_465: () => number;

    // 822 obf: bootstrap._ieo
    readonly method_466: (arg0: number) => void;

    // 822 obf: bootstrap._ieq
    readonly method_467: () => boolean;

    // 822 obf: bootstrap._dqt
    readonly method_390: () => unknown;

    // 822 obf: bootstrap._dqv
    readonly method_391: (arg0: unknown) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap._dqh
    override readonly method_282: (arg0: {
        // 822 obf: bootstrap._ies
        field_558: unknown;
    }) => void;

    // 822 obf: bootstrap._dqi
    override readonly method_284: (arg0?: unknown) => void;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._dqx
    readonly method_330: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 822 obf: bootstrap.bil.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: typeof RT7Core;
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1016 ');
        }

        let method_7618: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7619: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_477: EffectId.field_393 });
        var4 = arg0.field_236;

        let var6 = -1;
        let var7 = -1;
        this.method_453 = (): number => {
            return var6;
        };

        this.method_454 = (): number => {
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
        this.method_455 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_413();
            if (var1 === undefined) {
                var1 = var8.method_379();
            }
            return var1;
        };

        this.method_456 = () => {
            return var8;
        };

        this.method_457 = (): number => {
            return var12[0];
        };

        this.method_458 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_459 = (): number => {
            return var13[0];
        };

        this.method_460 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_461 = (): number => {
            return var13[1];
        };

        this.method_462 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_463 = (): number => {
            return var13[2];
        };

        this.method_464 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_465 = (): number => {
            return var13[3];
        };

        this.method_466 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_467 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_390 = () => {
            return var19.isEnabled(EffectType.field_129);
        };

        this.method_391 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_129);
            } else {
                var19.disable(EffectType.field_129);
            }
        };

        this.method_196 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7617 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_278();
                if (var4.method_414()) {
                    var19.enable(EffectType.field_142);
                } else {
                    var19.disable(EffectType.field_142);
                }
                var8 = var4.method_173(var6, var7, true, false, false);
                var8.method_155();
                var9 = var4.method_173(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_155();
                var10 = var4.method_173(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_155();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_282 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1017 ');
            }
            method_7617(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_380(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_558;
            if (var4.method_414()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_284 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1018 ');
            }
            if (var4.method_414()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_277 = (): void => {};

        this.method_278 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_156();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_292 = (): void => {
            var18 = false;
        };

        this.method_330 = function method_4182(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_381();
            method_7618(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7618(var9!.method_379()!, var10, 0, 1 / var9!.method_379()!.getHeight());
            method_7619(arg0, var10!.method_379()!, this.method_455()!, arg1);
            var4.method_382();
        };

        method_7618 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_459.id, undefined);
            ShaderManager.method_324(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            gl.uniform2f(var1.method_310(ShaderElement.field_293.id)!, arg2, arg3);
            (method_7620 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7620)(var1, arg1, var14);
            var4.method_329();
        };

        method_7619 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_393.id, var19);
            ShaderManager.method_324(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_226, arg1.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_291.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_227, arg2.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_298.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_310(ShaderElement.field_247.id)!, false, var11);
            }
            gl.uniform1f(var1.method_310(ShaderElement.field_360.id)!, var12[0]);
            gl.uniform4f(var1.method_310(ShaderElement.field_361.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7620 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7620)(var1, arg3, var14);
            var4.method_329();
        };

        const method_7620 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_380(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_310(ShaderElement.field_243.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
