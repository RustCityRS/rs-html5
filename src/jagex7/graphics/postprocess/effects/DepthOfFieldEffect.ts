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

// 854 obf: bootstrap.xr.a
// 854 obf: bootstrap.xr
export class DepthOfFieldEffect extends Effect {
    // 854 obf: bootstrap._ihg
    readonly method_626: () => number;

    // 854 obf: bootstrap._ihh
    readonly method_627: () => number;

    // 854 obf: bootstrap._ihi
    readonly method_628: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._ihj
    readonly method_629: () => Framebuffer | null;

    // 854 obf: bootstrap._ihk
    readonly method_630: () => number;

    // 854 obf: bootstrap._ihm
    readonly method_631: (arg0: number) => void;

    // 854 obf: bootstrap._ihn
    readonly method_632: () => number;

    // 854 obf: bootstrap._iho
    readonly method_633: (arg0: number) => void;

    // 854 obf: bootstrap._ihp
    readonly method_634: () => number;

    // 854 obf: bootstrap._ihr
    readonly method_635: (arg0: number) => void;

    // 854 obf: bootstrap._ihs
    readonly method_636: () => number;

    // 854 obf: bootstrap._iht
    readonly method_637: (arg0: number) => void;

    // 854 obf: bootstrap._ihv
    readonly method_638: () => number;

    // 854 obf: bootstrap._ihx
    readonly method_639: (arg0: number) => void;

    // 854 obf: bootstrap._ihy
    readonly method_640: () => boolean;

    // 854 obf: bootstrap._doo
    readonly method_618: () => unknown;

    // 854 obf: bootstrap._dop
    readonly method_619: (arg0: unknown) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap._dnw
    override readonly method_123: (arg0: {
        // 854 obf: bootstrap._iia
        field_731: unknown;
    }) => void;

    // 854 obf: bootstrap._dnx
    override readonly method_125: (arg0?: unknown) => void;

    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._doq
    readonly method_512: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 854 obf: bootstrap.xr.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: typeof RT7Core;
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1280 ');
        }

        let method_7611: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7612: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_83: EffectId.field_98 });
        var4 = arg0.field_261;

        let var6 = -1;
        let var7 = -1;
        this.method_626 = (): number => {
            return var6;
        };

        this.method_627 = (): number => {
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
        this.method_628 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_625();
            if (var1 === undefined) {
                var1 = var8.method_322();
            }
            return var1;
        };

        this.method_629 = () => {
            return var8;
        };

        this.method_630 = (): number => {
            return var12[0];
        };

        this.method_631 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_632 = (): number => {
            return var13[0];
        };

        this.method_633 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_634 = (): number => {
            return var13[1];
        };

        this.method_635 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_636 = (): number => {
            return var13[2];
        };

        this.method_637 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_638 = (): number => {
            return var13[3];
        };

        this.method_639 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_640 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_618 = () => {
            return var19.isEnabled(EffectType.field_312);
        };

        this.method_619 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_312);
            } else {
                var19.disable(EffectType.field_312);
            }
        };

        this.method_291 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7610 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_119();
                if (var4.method_624()) {
                    var19.enable(EffectType.field_324);
                } else {
                    var19.disable(EffectType.field_324);
                }
                var8 = var4.method_320(var6, var7, true, false, false);
                var8.method_129();
                var9 = var4.method_320(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_129();
                var10 = var4.method_320(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_129();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_123 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1281 ');
            }
            method_7610(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_323(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_731;
            if (var4.method_624()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_125 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1282 ');
            }
            if (var4.method_624()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_118 = (): void => {};

        this.method_119 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_128();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_131 = (): void => {
            var18 = false;
        };

        this.method_512 = function method_4259(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_324();
            method_7611(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7611(var9!.method_322()!, var10, 0, 1 / var9!.method_322()!.getHeight());
            method_7612(arg0, var10!.method_322()!, this.method_628()!, arg1);
            var4.method_325();
        };

        method_7611 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_382.id, undefined);
            ShaderManager.method_288(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            gl.uniform2f(var1.method_274(ShaderElement.field_151.id)!, arg2, arg3);
            (method_7613 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7613)(var1, arg1, var14);
            var4.method_326();
        };

        method_7612 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_98.id, var19);
            ShaderManager.method_288(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_255, arg1.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_149.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_256, arg2.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_156.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_274(ShaderElement.field_105.id)!, false, var11);
            }
            gl.uniform1f(var1.method_274(ShaderElement.field_218.id)!, var12[0]);
            gl.uniform4f(var1.method_274(ShaderElement.field_219.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7613 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7613)(var1, arg3, var14);
            var4.method_326();
        };

        const method_7613 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_323(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_274(ShaderElement.field_101.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
