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

// 780 obf: bootstrap.bcv.a
// 780 obf: bootstrap.bcv
export class DepthOfFieldEffect extends Effect {
    // 780 obf: bootstrap._hwz
    readonly method_630: () => number;

    // 780 obf: bootstrap._hxa
    readonly method_631: () => number;

    // 780 obf: bootstrap._hxc
    readonly method_632: () => Texture2D | null | undefined;

    // 780 obf: bootstrap._hxd
    readonly method_633: () => Framebuffer | null;

    // 780 obf: bootstrap._hxe
    readonly method_634: () => number;

    // 780 obf: bootstrap._hxf
    readonly method_635: (arg0: number) => void;

    // 780 obf: bootstrap._hxh
    readonly method_636: () => number;

    // 780 obf: bootstrap._hxj
    readonly method_637: (arg0: number) => void;

    // 780 obf: bootstrap._hxk
    readonly method_638: () => number;

    // 780 obf: bootstrap._hxl
    readonly method_639: (arg0: number) => void;

    // 780 obf: bootstrap._hxm
    readonly method_640: () => number;

    // 780 obf: bootstrap._hxn
    readonly method_641: (arg0: number) => void;

    // 780 obf: bootstrap._hxp
    readonly method_642: () => number;

    // 780 obf: bootstrap._hxq
    readonly method_643: (arg0: number) => void;

    // 780 obf: bootstrap._hxs
    readonly method_644: () => boolean;

    // 780 obf: bootstrap._doy
    readonly method_626: () => unknown;

    // 780 obf: bootstrap._dpa
    readonly method_627: (arg0: unknown) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap._doi
    override readonly method_175: (arg0: {
        // 780 obf: bootstrap._hxt
        field_863: unknown;
    }) => void;

    // 780 obf: bootstrap._dok
    override readonly method_177: (arg0?: unknown) => void;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._dpb
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 780 obf: bootstrap.bcv.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('894 ');
        }

        let method_7392: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7393: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_397: EffectId.field_395 });
        var4 = arg0.field_266;

        let var6 = -1;
        let var7 = -1;
        this.method_630 = (): number => {
            return var6;
        };

        this.method_631 = (): number => {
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
        this.method_632 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_629();
            if (var1 === undefined) {
                var1 = var8.method_575();
            }
            return var1;
        };

        this.method_633 = () => {
            return var8;
        };

        this.method_634 = (): number => {
            return var12[0];
        };

        this.method_635 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_636 = (): number => {
            return var13[0];
        };

        this.method_637 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_638 = (): number => {
            return var13[1];
        };

        this.method_639 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_640 = (): number => {
            return var13[2];
        };

        this.method_641 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_642 = (): number => {
            return var13[3];
        };

        this.method_643 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_644 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_626 = () => {
            return var19.isEnabled(EffectType.field_293);
        };

        this.method_627 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_293);
            } else {
                var19.disable(EffectType.field_293);
            }
        };

        this.method_567 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7391 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_171();
                if (var4.method_628()) {
                    var19.enable(EffectType.field_306);
                } else {
                    var19.disable(EffectType.field_306);
                }
                var8 = var4.method_568(var6, var7, true, false, false);
                var8.method_574();
                var9 = var4.method_568(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_574();
                var10 = var4.method_568(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_574();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_175 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('895 ');
            }
            method_7391(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_572(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_863;
            if (var4.method_628()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_177 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('896 ');
            }
            if (var4.method_628()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_582();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_264 = (): void => {
            var18 = false;
        };

        this.method_505 = function method_4179(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_569();
            method_7392(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7392(var9!.method_575()!, var10, 0, 1 / var9!.method_575()!.getHeight());
            method_7393(arg0, var10!.method_575()!, this.method_632()!, arg1);
            var4.method_570();
        };

        method_7392 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_776.id, undefined);
            ShaderManager.method_564(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            gl.uniform2f(var1.method_149(ShaderElement.field_113.id)!, arg2, arg3);
            (method_7394 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7394)(var1, arg1, var14);
            var4.method_571();
        };

        method_7393 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_395.id, var19);
            ShaderManager.method_564(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_809, arg1.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_111.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_810, arg2.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_118.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_149(ShaderElement.field_67.id)!, false, var11);
            }
            gl.uniform1f(var1.method_149(ShaderElement.field_180.id)!, var12[0]);
            gl.uniform4f(var1.method_149(ShaderElement.field_181.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7394 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7394)(var1, arg3, var14);
            var4.method_571();
        };

        const method_7394 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_572(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_149(ShaderElement.field_63.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_182.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_189.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
