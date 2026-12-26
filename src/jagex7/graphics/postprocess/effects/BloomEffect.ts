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

// 854 obf: bootstrap.bqa.a
// 854 obf: bootstrap.bqa
export class BloomEffect extends Effect {
    // 854 obf: bootstrap._pxm
    readonly method_502: (arg0: number) => void;

    // 854 obf: bootstrap._pxo
    readonly method_503: (arg0?: unknown) => boolean;

    // 854 obf: bootstrap._pxp
    readonly method_504: (arg0: boolean) => void;

    // 854 obf: bootstrap._pxr
    readonly method_505: (arg0?: unknown) => number[];

    // 854 obf: bootstrap._pxs
    readonly method_506: (arg0: number[]) => void;

    // 854 obf: bootstrap._pxu
    readonly method_507: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._pxv
    readonly method_508: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._pxw
    readonly method_509: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._pxx
    readonly method_510: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._pxy
    readonly method_511: (
        arg0: {
            // 854 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._doq
    readonly method_512: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 854 obf: bootstrap.bqa.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: typeof RT7Core;
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1699 ');
        }

        let method_7585: (
            arg0: {
                // 854 obf: bootstrap._emv
                field_412: number[];
                // 854 obf: bootstrap._emz
                field_555: number;
                // 854 obf: bootstrap._emw
                field_574: number;
                // 854 obf: bootstrap._emy
                field_575: number[];
                // 854 obf: bootstrap._enb
                field_576: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7586: (
            arg0: {
                // 854 obf: bootstrap._emv
                field_412: number[];
                // 854 obf: bootstrap._emz
                field_555: number;
                // 854 obf: bootstrap._emw
                field_574: number;
                // 854 obf: bootstrap._emy
                field_575: number[];
                // 854 obf: bootstrap._enb
                field_576: number[];
            },
            arg1: number
        ) => boolean;
        let method_7588: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7589: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7590: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7591: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_83: EffectId.field_90 });
        var8 = arg0.field_261;

        const var10 = [1, 1, 1];
        const var11 = {
            field_412: var10,
            field_574: -1,
            field_575: var10,
            field_555: -1,
            field_576: var10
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
        let var15: number = BloomQuality.field_569;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_502 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_503 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_504 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_505 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_506 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_507 = () => {
            if (var17 !== null) {
                return var17.method_322();
            } else {
                return null;
            }
        };

        this.method_508 = () => {
            if (var18 !== null) {
                return var18.method_322();
            } else {
                return null;
            }
        };

        this.method_509 = () => {
            if (var19 !== null) {
                return var19.method_322();
            } else {
                return null;
            }
        };

        this.method_510 = () => {
            if (var20 !== null) {
                return var20.method_322();
            } else {
                return null;
            }
        };

        this.method_511 = (arg0, arg1: number): void => {
            method_7585(var11, arg0.slice(0), arg1);
        };

        method_7585 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_412 = arg1;
                arg0.field_555 = -1;
                arg0.field_574 = -1;
                arg0.field_575 = arg1;
                arg0.field_576 = arg1;
            } else {
                arg0.field_575 = arg0.field_412.slice(0);
                arg0.field_574 = var9;
                arg0.field_576 = arg1;
                arg0.field_555 = var9 + arg2;
            }
        };

        this.method_291 = (arg0: number): void => {
            var9 = arg0;
            method_7586(var11, var9);
        };

        method_7586 = (arg0, arg1: number) => {
            if (arg0.field_555 >= arg1) {
                const var1 = (arg1 - arg0.field_574) / (arg0.field_555 - arg0.field_574);
                for (let var2 = 0; var2 < arg0.field_575.length; var2++) {
                    arg0.field_412[var2] = arg0.field_575[var2] + var1 * (arg0.field_576[var2] - arg0.field_575[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_118 = (): void => {};

        this.method_119 = (): void => {
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_128();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_128();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_128();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_128();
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

        this.method_131 = (): void => {};

        const method_7587 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_119();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_458) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_569) {
                    var5 = var12[3];
                }

                var17 = var8.method_320(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_129();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_320(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_129();
                }
                var19 = var8.method_320(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_129();
                var20 = var8.method_320(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_129();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_512 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7587(var1, var2);
            var8.method_324();
            method_7588(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7589(var17!.method_322()!, var18, 1 / var17!.method_322()!.getWidth(), 1 / var17!.method_322()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7590(var3_2!.method_322()!, var19, 1 / var3_2!.method_322()!.getWidth(), 0);
            method_7590(var19!.method_322()!, var20, 0, 1 / var19!.method_322()!.getWidth());
            method_7591(var20!.method_322()!, arg0, arg1, arg2, arg3);
            var8.method_325();
        };

        method_7588 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_384.id, undefined);
            ShaderManager.method_288(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            gl.uniform1f(var1.method_274(ShaderElement.field_150.id)!, var11.field_412[0]);
            (method_7592 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7592)(var1, arg1, var22);
            var8.method_326();
        };

        method_7589 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_386.id, undefined);
            ShaderManager.method_288(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            gl.uniform2f(var1.method_274(ShaderElement.field_151.id)!, arg2, arg3);
            (method_7592 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7592)(var1, arg1, var22);
            var8.method_326();
        };

        method_7590 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 854 obf: bootstrap._usj
                method_274: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_569) {
                var1 = ShaderManager.method_259(ShaderType.field_383.id, undefined) as {
                    // 854 obf: bootstrap._usj
                    method_274: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.method_259(ShaderType.field_382.id, undefined) as {
                    // 854 obf: bootstrap._usj
                    method_274: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_288 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_288)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id), var2);
            gl.uniform2f(var1.method_274(ShaderElement.field_151.id), arg2, arg3);
            (method_7592 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7592)(var1, arg1, var22);
            var8.method_326();
        };

        method_7591 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_385.id, undefined);
            ShaderManager.method_288(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_255, arg1.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_149.id)!, var2);
            gl.uniform1f(var1.method_274(ShaderElement.field_152.id)!, var11.field_412[1]);
            gl.uniform1f(var1.method_274(ShaderElement.field_153.id)!, var11.field_412[2]);
            (
                method_7592 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7592
            )(var1, arg2, var22, arg3, arg4);
            var8.method_326();
        };

        const method_7592 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_323(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_274(ShaderElement.field_101.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
