import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 822 obf: bootstrap.bwb.a
// 822 obf: bootstrap.bwb
export class LevelsEffect extends Effect {
    // 822 obf: bootstrap._xja
    readonly method_476: (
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

    // 822 obf: bootstrap._epp
    override readonly method_280: () => boolean;

    // 822 obf: bootstrap._dqx
    readonly method_330: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 822 obf: bootstrap.bwb.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: typeof RT7Core;
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1677 ');
        }

        let method_7621: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[];
                // 822 obf: bootstrap._epd
                field_599: number[];
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: number[];
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7622: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[];
                // 822 obf: bootstrap._epd
                field_599: number[];
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: number[];
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_477: EffectId.field_387 });
        var4 = arg0.field_236;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_494: var6,
            field_509: -1,
            field_599: var6,
            field_510: -1,
            field_600: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_476 = (arg0, arg1: number): void => {
            method_7621(var7, arg0.slice(0), arg1);
        };

        method_7621 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_494 = arg1;
            } else {
                arg0.field_599 = arg0.field_494.slice(0);
                arg0.field_509 = var5;
                arg0.field_600 = arg1;
                arg0.field_510 = var5 + arg2;
            }
        };

        this.method_196 = (arg0: number): void => {
            var5 = arg0;
            method_7622(var7, var5);
        };

        method_7622 = (arg0, arg1: number) => {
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
            if (var12 !== undefined) {
                var12.releaseResources();
                var12 = undefined;
            }
            if (var13 !== undefined) {
                var13.releaseResources();
                var13 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_292 = (): void => {};

        this.method_280 = (): boolean => {
            const var1 = var7.field_494;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_7623 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var8 !== var1 || var9 !== var2) {
                var8 = var1;
                var9 = var2;
                var10 = mat4.ortho(0, var8, 0, var9, 0.1, 5e3, var10);
                if (var12 === undefined) {
                    var12 = new ScreenQuad(var4);
                }
                var12.set(0, 0, var8, var9);
            } else if (var12 === undefined) {
                var12 = new ScreenQuad(var4);
                var12.set(0, 0, var8, var9);
            }
        };

        this.method_330 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7623(var1, var2);
            var4.method_381();
            const var3 = var7.field_494;
            const var4_2 = ShaderManager.getShader(ShaderType.field_387.id, undefined);
            ShaderManager.method_324(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_310(ShaderElement.field_290.id)!, var5);
            gl.uniform1f(var4_2.method_310(ShaderElement.field_296.id)!, var3[0]);
            gl.uniform4f(var4_2.method_310(ShaderElement.field_297.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.method_380(0, 0, var6, var7_2);
            let var8 = var10;
            if (arg3 !== undefined) {
                if (var13 === undefined) {
                    var13 = new ScreenQuad(var4);
                }
                arg3[1] = var7_2 - (arg3[1] + arg3[3]);

                if (arg2 !== undefined && (arg2[0] !== 0 || arg2[1] !== 0 || arg2[2] !== var1 || arg2[3] !== var2)) {
                    arg2[1] = var2 - (arg2[1] + arg2[3]);
                    const var9 = arg2[0] / var1;
                    const var10_2 = arg2[1] / var2;
                    const var11_2 = (arg2[0] + arg2[2]) / var1;
                    const var12_2 = (arg2[1] + arg2[3]) / var2;
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3], var9, var10_2, var11_2, var12_2);
                } else {
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3]);
                }
                var13.bind();
                var8 = mat4.ortho(0, var6, 0, var7_2, 0.1, 5e3, var11);
            } else {
                var12!.bind();
            }
            var4.setBlendState(false);
            (gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var8) => void) & typeof gl.uniformMatrix4fv)(
                var4_2.method_310(ShaderElement.field_243.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.method_312(ShaderElement.field_362.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_312(ShaderElement.field_369.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_382();
        };
    }
}
