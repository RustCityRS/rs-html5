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

// 855 obf: bootstrap.vf.a
// 855 obf: bootstrap.vf
export class DepthOfFieldEffect extends Effect {
    // 855 obf: bootstrap._ihr
    readonly method_538: () => number;

    // 855 obf: bootstrap._ihs
    readonly method_539: () => number;

    // 855 obf: bootstrap._ihu
    readonly method_540: () => Texture2D | null | undefined;

    // 855 obf: bootstrap._ihw
    readonly method_541: () => Framebuffer | null;

    // 855 obf: bootstrap._ihx
    readonly method_542: () => number;

    // 855 obf: bootstrap._ihy
    readonly method_543: (arg0: number) => void;

    // 855 obf: bootstrap._ihz
    readonly method_544: () => number;

    // 855 obf: bootstrap._iia
    readonly method_545: (arg0: number) => void;

    // 855 obf: bootstrap._iic
    readonly method_546: () => number;

    // 855 obf: bootstrap._iie
    readonly method_547: (arg0: number) => void;

    // 855 obf: bootstrap._iig
    readonly method_548: () => number;

    // 855 obf: bootstrap._iii
    readonly method_549: (arg0: number) => void;

    // 855 obf: bootstrap._iik
    readonly method_550: () => number;

    // 855 obf: bootstrap._iil
    readonly method_551: (arg0: number) => void;

    // 855 obf: bootstrap._iin
    readonly method_552: () => boolean;

    // 855 obf: bootstrap._dnu
    readonly method_439: () => unknown;

    // 855 obf: bootstrap._dnw
    readonly method_440: (arg0: unknown) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap._dne
    override readonly method_376: (arg0: {
        // 855 obf: bootstrap._iip
        field_829: unknown;
    }) => void;

    // 855 obf: bootstrap._dng
    override readonly method_378: (arg0?: unknown) => void;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._dnx
    readonly method_442: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 855 obf: bootstrap.vf.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: typeof RT7Core;
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('1071 ');
        }

        let method_7605: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7606: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_662: EffectId.field_724 });
        var4 = arg0.field_129;

        let var6 = -1;
        let var7 = -1;
        this.method_538 = (): number => {
            return var6;
        };

        this.method_539 = (): number => {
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
        this.method_540 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_512();
            if (var1 === undefined) {
                var1 = var8.method_428();
            }
            return var1;
        };

        this.method_541 = () => {
            return var8;
        };

        this.method_542 = (): number => {
            return var12[0];
        };

        this.method_543 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_544 = (): number => {
            return var13[0];
        };

        this.method_545 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_546 = (): number => {
            return var13[1];
        };

        this.method_547 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_548 = (): number => {
            return var13[2];
        };

        this.method_549 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_550 = (): number => {
            return var13[3];
        };

        this.method_551 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_552 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_439 = () => {
            return var19.isEnabled(EffectType.field_630);
        };

        this.method_440 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_630);
            } else {
                var19.disable(EffectType.field_630);
            }
        };

        this.method_124 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7604 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_372();
                if (var4.method_513()) {
                    var19.enable(EffectType.field_643);
                } else {
                    var19.disable(EffectType.field_643);
                }
                var8 = var4.method_180(var6, var7, true, false, false);
                var8.method_90();
                var9 = var4.method_180(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_90();
                var10 = var4.method_180(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_90();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_376 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1072 ');
            }
            method_7604(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_203(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_829;
            if (var4.method_513()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_378 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1073 ');
            }
            if (var4.method_513()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_371 = (): void => {};

        this.method_372 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_91();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_441 = (): void => {
            var18 = false;
        };

        this.method_442 = function method_4270(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_429();
            method_7605(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7605(var9!.method_428()!, var10, 0, 1 / var9!.method_428()!.getHeight());
            method_7606(arg0, var10!.method_428()!, this.method_540()!, arg1);
            var4.method_430();
        };

        method_7605 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_705.id, undefined);
            ShaderManager.method_425(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_104, arg0.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            gl.uniform2f(var1.method_407(ShaderElement.field_221.id)!, arg2, arg3);
            (method_7607 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7607)(var1, arg1, var14);
            var4.method_431();
        };

        method_7606 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_724.id, var19);
            ShaderManager.method_425(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_104, arg0.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_105, arg1.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_219.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_106, arg2.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_226.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_407(ShaderElement.field_175.id)!, false, var11);
            }
            gl.uniform1f(var1.method_407(ShaderElement.field_288.id)!, var12[0]);
            gl.uniform4f(var1.method_407(ShaderElement.field_289.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7607 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7607)(var1, arg3, var14);
            var4.method_431();
        };

        const method_7607 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_203(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_407(ShaderElement.field_171.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_290.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_297.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
