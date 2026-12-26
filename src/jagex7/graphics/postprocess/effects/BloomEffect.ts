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

// 822 obf: bootstrap.ev.a
// 822 obf: bootstrap.ev
export class BloomEffect extends Effect {
    // 822 obf: bootstrap._poy
    readonly method_496: (arg0: number) => void;

    // 822 obf: bootstrap._ppa
    readonly method_497: (arg0?: unknown) => boolean;

    // 822 obf: bootstrap._ppb
    readonly method_498: (arg0: boolean) => void;

    // 822 obf: bootstrap._ppc
    readonly method_499: (arg0?: unknown) => number[];

    // 822 obf: bootstrap._ppe
    readonly method_500: (arg0: number[]) => void;

    // 822 obf: bootstrap._ppf
    readonly method_501: () => Texture2D | null | undefined;

    // 822 obf: bootstrap._pph
    readonly method_502: () => Texture2D | null | undefined;

    // 822 obf: bootstrap._ppj
    readonly method_503: () => Texture2D | null | undefined;

    // 822 obf: bootstrap._ppk
    readonly method_504: () => Texture2D | null | undefined;

    // 822 obf: bootstrap._ppl
    readonly method_505: (
        arg0: {
            // 822 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._dqx
    readonly method_330: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 822 obf: bootstrap.ev.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: typeof RT7Core;
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1431 ');
        }

        let method_7629: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[];
                // 822 obf: bootstrap._epe
                field_510: number;
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epd
                field_599: number[];
                // 822 obf: bootstrap._epf
                field_600: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7630: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[];
                // 822 obf: bootstrap._epe
                field_510: number;
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epd
                field_599: number[];
                // 822 obf: bootstrap._epf
                field_600: number[];
            },
            arg1: number
        ) => boolean;
        let method_7632: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7633: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7634: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7635: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_477: EffectId.field_386 });
        var8 = arg0.field_236;

        const var10 = [1, 1, 1];
        const var11 = {
            field_494: var10,
            field_509: -1,
            field_599: var10,
            field_510: -1,
            field_600: var10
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
        let var15: number = BloomQuality.field_397;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_496 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_497 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_498 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_499 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_500 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_501 = () => {
            if (var17 !== null) {
                return var17.method_379();
            } else {
                return null;
            }
        };

        this.method_502 = () => {
            if (var18 !== null) {
                return var18.method_379();
            } else {
                return null;
            }
        };

        this.method_503 = () => {
            if (var19 !== null) {
                return var19.method_379();
            } else {
                return null;
            }
        };

        this.method_504 = () => {
            if (var20 !== null) {
                return var20.method_379();
            } else {
                return null;
            }
        };

        this.method_505 = (arg0, arg1: number): void => {
            method_7629(var11, arg0.slice(0), arg1);
        };

        method_7629 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_494 = arg1;
                arg0.field_510 = -1;
                arg0.field_509 = -1;
                arg0.field_599 = arg1;
                arg0.field_600 = arg1;
            } else {
                arg0.field_599 = arg0.field_494.slice(0);
                arg0.field_509 = var9;
                arg0.field_600 = arg1;
                arg0.field_510 = var9 + arg2;
            }
        };

        this.method_196 = (arg0: number): void => {
            var9 = arg0;
            method_7630(var11, var9);
        };

        method_7630 = (arg0, arg1: number) => {
            if (arg0.field_510 >= arg1) {
                const var1 = (arg1 - arg0.field_509) / (arg0.field_510 - arg0.field_509);
                for (let var2 = 0; var2 < arg0.field_599.length; var2++) {
                    arg0.field_494[var2] = arg0.field_599[var2] + var1 * (arg0.field_600[var2] - arg0.field_599[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_277 = (): void => {};

        this.method_278 = (): void => {
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_156();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_156();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_156();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_156();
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

        this.method_292 = (): void => {};

        const method_7631 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_278();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_206) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_397) {
                    var5 = var12[3];
                }

                var17 = var8.method_173(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_155();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_173(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_155();
                }
                var19 = var8.method_173(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_155();
                var20 = var8.method_173(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_155();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_330 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7631(var1, var2);
            var8.method_381();
            method_7632(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7633(var17!.method_379()!, var18, 1 / var17!.method_379()!.getWidth(), 1 / var17!.method_379()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7634(var3_2!.method_379()!, var19, 1 / var3_2!.method_379()!.getWidth(), 0);
            method_7634(var19!.method_379()!, var20, 0, 1 / var19!.method_379()!.getWidth());
            method_7635(var20!.method_379()!, arg0, arg1, arg2, arg3);
            var8.method_382();
        };

        method_7632 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_461.id, undefined);
            ShaderManager.method_324(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            gl.uniform1f(var1.method_310(ShaderElement.field_292.id)!, var11.field_494[0]);
            (method_7636 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7636)(var1, arg1, var22);
            var8.method_329();
        };

        method_7633 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_463.id, undefined);
            ShaderManager.method_324(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            gl.uniform2f(var1.method_310(ShaderElement.field_293.id)!, arg2, arg3);
            (method_7636 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7636)(var1, arg1, var22);
            var8.method_329();
        };

        method_7634 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 822 obf: bootstrap._ufl
                method_310: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_397) {
                var1 = ShaderManager.getShader(ShaderType.field_460.id, undefined) as {
                    // 822 obf: bootstrap._ufl
                    method_310: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_459.id, undefined) as {
                    // 822 obf: bootstrap._ufl
                    method_310: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_324 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_324)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id), var2);
            gl.uniform2f(var1.method_310(ShaderElement.field_293.id), arg2, arg3);
            (method_7636 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7636)(var1, arg1, var22);
            var8.method_329();
        };

        method_7635 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_462.id, undefined);
            ShaderManager.method_324(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_226, arg1.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_310(ShaderElement.field_291.id)!, var2);
            gl.uniform1f(var1.method_310(ShaderElement.field_294.id)!, var11.field_494[1]);
            gl.uniform1f(var1.method_310(ShaderElement.field_295.id)!, var11.field_494[2]);
            (
                method_7636 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7636
            )(var1, arg2, var22, arg3, arg4);
            var8.method_329();
        };

        const method_7636 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_380(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_310(ShaderElement.field_243.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
