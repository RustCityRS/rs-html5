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

// 780 obf: bootstrap.ir.a
// 780 obf: bootstrap.ir
export class BloomEffect extends Effect {
    // 780 obf: bootstrap._ozw
    readonly method_680: (arg0: number) => void;

    // 780 obf: bootstrap._ozx
    readonly method_681: (arg0?: unknown) => boolean;

    // 780 obf: bootstrap._ozz
    readonly method_682: (arg0: boolean) => void;

    // 780 obf: bootstrap._paa
    readonly method_683: (arg0?: unknown) => number[];

    // 780 obf: bootstrap._pac
    readonly method_684: (arg0: number[]) => void;

    // 780 obf: bootstrap._pae
    readonly method_685: () => Texture2D | null | undefined;

    // 780 obf: bootstrap._pag
    readonly method_686: () => Texture2D | null | undefined;

    // 780 obf: bootstrap._pah
    readonly method_687: () => Texture2D | null | undefined;

    // 780 obf: bootstrap._pai
    readonly method_688: () => Texture2D | null | undefined;

    // 780 obf: bootstrap._pak
    readonly method_689: (
        arg0: {
            // 780 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._dpb
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 780 obf: bootstrap.ir.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('1297 ');
        }

        let method_7400: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._eks
                field_822: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7401: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._eks
                field_822: number[];
            },
            arg1: number
        ) => boolean;
        let method_7403: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7404: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7405: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7406: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_397: EffectId.field_388 });
        var8 = arg0.field_266;

        const var10 = [1, 1, 1];
        const var11 = {
            field_279: var10,
            field_821: -1,
            field_820: var10,
            field_823: -1,
            field_822: var10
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
        let var15: number = BloomQuality.field_862;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_680 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_681 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_682 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_683 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_684 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_685 = () => {
            if (var17 !== null) {
                return var17.method_575();
            } else {
                return null;
            }
        };

        this.method_686 = () => {
            if (var18 !== null) {
                return var18.method_575();
            } else {
                return null;
            }
        };

        this.method_687 = () => {
            if (var19 !== null) {
                return var19.method_575();
            } else {
                return null;
            }
        };

        this.method_688 = () => {
            if (var20 !== null) {
                return var20.method_575();
            } else {
                return null;
            }
        };

        this.method_689 = (arg0, arg1: number): void => {
            method_7400(var11, arg0.slice(0), arg1);
        };

        method_7400 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_279 = arg1;
                arg0.field_823 = -1;
                arg0.field_821 = -1;
                arg0.field_820 = arg1;
                arg0.field_822 = arg1;
            } else {
                arg0.field_820 = arg0.field_279.slice(0);
                arg0.field_821 = var9;
                arg0.field_822 = arg1;
                arg0.field_823 = var9 + arg2;
            }
        };

        this.method_567 = (arg0: number): void => {
            var9 = arg0;
            method_7401(var11, var9);
        };

        method_7401 = (arg0, arg1: number) => {
            if (arg0.field_823 >= arg1) {
                const var1 = (arg1 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
                for (let var2 = 0; var2 < arg0.field_820.length; var2++) {
                    arg0.field_279[var2] = arg0.field_820[var2] + var1 * (arg0.field_822[var2] - arg0.field_820[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_582();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_582();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_582();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_582();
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

        this.method_264 = (): void => {};

        const method_7402 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_171();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_538) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_862) {
                    var5 = var12[3];
                }

                var17 = var8.method_568(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_574();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_568(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_574();
                }
                var19 = var8.method_568(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_574();
                var20 = var8.method_568(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_574();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_505 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7402(var1, var2);
            var8.method_569();
            method_7403(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7404(var17!.method_575()!, var18, 1 / var17!.method_575()!.getWidth(), 1 / var17!.method_575()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7405(var3_2!.method_575()!, var19, 1 / var3_2!.method_575()!.getWidth(), 0);
            method_7405(var19!.method_575()!, var20, 0, 1 / var19!.method_575()!.getWidth());
            method_7406(var20!.method_575()!, arg0, arg1, arg2, arg3);
            var8.method_570();
        };

        method_7403 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_778.id, undefined);
            ShaderManager.method_564(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            gl.uniform1f(var1.method_149(ShaderElement.field_112.id)!, var11.field_279[0]);
            (method_7407 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7407)(var1, arg1, var22);
            var8.method_571();
        };

        method_7404 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_780.id, undefined);
            ShaderManager.method_564(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            gl.uniform2f(var1.method_149(ShaderElement.field_113.id)!, arg2, arg3);
            (method_7407 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7407)(var1, arg1, var22);
            var8.method_571();
        };

        method_7405 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 780 obf: bootstrap._tek
                method_149: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_862) {
                var1 = ShaderManager.method_555(ShaderType.field_777.id, undefined) as {
                    // 780 obf: bootstrap._tek
                    method_149: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.method_555(ShaderType.field_776.id, undefined) as {
                    // 780 obf: bootstrap._tek
                    method_149: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_564 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_564)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id), var2);
            gl.uniform2f(var1.method_149(ShaderElement.field_113.id), arg2, arg3);
            (method_7407 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7407)(var1, arg1, var22);
            var8.method_571();
        };

        method_7406 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_779.id, undefined);
            ShaderManager.method_564(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_809, arg1.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_149(ShaderElement.field_111.id)!, var2);
            gl.uniform1f(var1.method_149(ShaderElement.field_114.id)!, var11.field_279[1]);
            gl.uniform1f(var1.method_149(ShaderElement.field_115.id)!, var11.field_279[2]);
            (
                method_7407 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7407
            )(var1, arg2, var22, arg3, arg4);
            var8.method_571();
        };

        const method_7407 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_572(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_149(ShaderElement.field_63.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_182.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_189.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
