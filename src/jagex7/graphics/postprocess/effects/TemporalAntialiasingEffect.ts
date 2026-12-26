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

// 822 obf: bootstrap.bxs.a
// 822 obf: bootstrap.bxs
export class TemporalAntialiasingEffect extends Effect {
    // 822 obf: bootstrap._laj
    readonly method_515: (arg0: boolean) => void;

    // 822 obf: bootstrap._lal
    readonly method_516: (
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
    readonly method_330: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]) => void;

    // 822 obf: bootstrap.bxs.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: typeof RT7Core;
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1159 ');
        }

        let method_7643: (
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
        let method_7644: (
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
        let method_7646: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_477: EffectId.field_392 });
        var5 = arg0.field_236;

        const var7 = [1];
        const var8 = {
            field_494: var7,
            field_509: -1,
            field_599: var7,
            field_510: -1,
            field_600: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        let var15: Texture2D | null = null;
        let var16 = true;
        this.method_515 = (arg0: boolean): void => {
            var16 = arg0;
        };

        this.method_516 = (arg0, arg1: number): void => {
            method_7643(var8, arg0.slice(0), arg1);
        };

        method_7643 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_494 = arg1;
            } else {
                arg0.field_599 = arg0.field_494.slice(0);
                arg0.field_509 = var6;
                arg0.field_600 = arg1;
                arg0.field_510 = var6 + arg2;
            }
        };

        this.method_196 = (arg0: number): void => {
            var6 = arg0;
            method_7644(var8, var6);
        };

        method_7644 = (arg0, arg1: number) => {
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
            var9 = var10 = -1;
            if (var15 !== null) {
                var15.method_156();
                var15 = null;
            }
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_292 = (): void => {};

        const method_7645 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var9 !== var1 || var10 !== var2) {
                var9 = var1;
                var10 = var2;
                var11[0] = 1 / var9;
                var11[1] = 1 / var10;
                var12 = mat4.ortho(0, var9, 0, var10, 0.1, 5e3, var12);
            }
        };

        this.method_330 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            let var3_2: number;
            let var4: number;
            if (arg1 !== null) {
                var3_2 = var1;
                var4 = var2;
            } else {
                var3_2 = arg3[2];
                var4 = arg3[3];
            }
            method_7645(var1, var2);
            var5.method_381();
            const var5_2 = ShaderManager.getShader(ShaderType.field_392.id, undefined);
            ShaderManager.method_324(var5_2, true);
            const gl = var5.gl!;
            const var6 = var5.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_310(ShaderElement.field_290.id)!, var6);
            if (var15 === null) {
                var15 = arg0;
                var15.method_155();
            }
            const var7 = var5.bindTexture(TextureUnits.field_226, var15.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_310(ShaderElement.field_291.id)!, var7);
            if (var15 !== null) {
                var15.method_156();
            }
            var15 = arg0;
            if (var15 !== null) {
                var15.method_155();
            }
            gl.uniform2f(var5_2.method_310(ShaderElement.field_356.id)!, var1, var2);
            gl.uniform2f(var5_2.method_310(ShaderElement.field_357.id)!, var3_2, var4);
            gl.uniform1f(var5_2.method_310(ShaderElement.field_358.id)!, var16 ? 1 : -1);
            let var8 = 0.35;
            if (!var16) {
                var8 = 1 - var8;
            }
            gl.uniform1f(var5_2.method_310(ShaderElement.field_359.id)!, var8);
            (
                method_7646 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7646
            )(var5_2, arg1, var12, arg2, arg3);
            var5.method_329();
            var5.method_382();
        };

        method_7646 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_380(0, 0, var1, var2);
            if (var14 === undefined) {
                var14 = new ScreenQuad(var5);
            }
            if (arg4 !== undefined) {
                const var3 = var9;
                const var4 = var10;
                arg4[1] = var2 - (arg4[1] + arg4[3]);
                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7, var8);
                } else {
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var13);
            } else {
                var14.set(0, 0, var9, var10);
            }
            var5.setBlendState(false);
            var14.bind();
            const gl = var5.gl!;
            gl.uniformMatrix4fv(arg0.method_310(ShaderElement.field_243.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
