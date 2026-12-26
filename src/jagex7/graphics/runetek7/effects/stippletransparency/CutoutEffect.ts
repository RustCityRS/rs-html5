import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { QuadBuffers } from '../../renderer/QuadBuffers';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: bootstrap.ot.a
// 822 obf: bootstrap.ot
export class CutoutEffect extends Effect {
    // 822 obf: bootstrap._gie
    readonly method_392: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: bootstrap._dqx
    readonly method_330: (
        arg0: {
            // 822 obf: bootstrap._exr
            method_165: () => unknown;
        },
        arg1: {
            // 822 obf: bootstrap._eku
            getWidth: () => number;

            // 822 obf: bootstrap._ekw
            getHeight: () => number;
        }
    ) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0?: unknown) => void;

    // 822 obf: bootstrap.ot.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_173: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            viewportWidth: number;
            viewportHeight: number;
            method_381: () => void;
            method_382: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_329: () => void;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        let method_7603: (
            arg0: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg1: Framebuffer | undefined
        ) => void;
        let method_7604: (
            arg0: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_7605: (
            arg0: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg1: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg2: {
                // 822 obf: bootstrap._eku
                getWidth: () => number;

                // 822 obf: bootstrap._ekw
                getHeight: () => number;
            }
        ) => void;

        const var5 = 20;
        let var6: typeof arg0.field_236;
        const var7 = new Float32Array(4);
        const var8 = new Float32Array(4);
        const var9 = new Float32Array(4);
        let var10: number | undefined = undefined;
        let var11: Framebuffer | undefined = undefined;
        let var12: Framebuffer | undefined = undefined;
        const var13 = mat4.create();
        const var14 = mat4.create();
        let var15: { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null } | undefined = undefined;
        let var16: { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null } | undefined = undefined;
        let var17: { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null } | undefined = undefined;
        let var18: unknown;
        if (arg0.field_236 === undefined) {
            throw new Error('1266 ');
        }
        super({ field_477: EffectId.field_133 });
        var6 = arg0.field_236;

        this.method_392 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            var8[0] = arg0;
            var8[1] = arg1;
            var8[2] = arg2;
            var8[3] = arg3;
        };

        this.clearInner = (): void => {};

        this.method_292 = (): void => {};

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_197(ShaderElement.field_317, var8);
            } else {
                arg0.method_197(ShaderElement.field_317, var7);
            }
        };

        this.method_330 = (arg0, arg1): void => {
            {
                throw new Error('1267 ');
            }
            const var1_2 = var8[2] * 2 + var5 * 2;
            if (var10 !== var1_2) {
                var10 = var1_2;
                var9[0] = var10! / 2;
                var9[1] = var10! / 2;
                var9[2] = var8[2];
                var9[3] = var5 / 2;
                var11 = var6.method_173(var10, var10, false, false, false);
                var11!.method_155();
                var12 = var6.method_173(var10, var10, false, false, false);
                var12!.method_155();
                const var2_2 = var6.viewportWidth;
                const var3_2 = var6.viewportHeight;
                (
                    mat4.ortho as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: typeof var10,
                        arg4: number,
                        arg5: number,
                        arg6: typeof var13
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.ortho
                )(0, var10!, 0, var10, 0.1, 5e3, var13);
                mat4.ortho(0, var2_2, 0, var3_2, 0.1, 5e3, var14);
                const var4 = (var8[0] - var8[2] - var5) / var2_2;
                const var5_2 = (var8[1] - var8[2] - var5) / var3_2;
                const var6_2 = (var8[0] + var8[2] + var5) / var2_2;
                const var7 = (var8[1] + var8[2] + var5) / var3_2;
                var15 = (
                    QuadBuffers.method_378 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number
                    ) => { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_378
                )(var6, 0, 0, var10!, var10, var4, var5_2, var6_2, var7);
                var16 = (
                    QuadBuffers.method_378 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_378
                )(var6, 0, 0, var10!, var10);
                var17 = QuadBuffers.method_378(var6, 0, 0, var2_2, var3_2);
                var18 = (
                    QuadBuffers.method_378 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_532: WebGLBuffer | null; field_533: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_378
                )(var6, var8[0] - var8[2] - var5, var8[1] - var8[2] - var5, var10!, var10);
            }
            var6.method_381();
            method_7603(arg0, var11);
            method_7604(
                var11!.method_379() as {
                    // 822 obf: bootstrap._exr
                    method_165: () => unknown;
                },
                var12,
                1 / var10!,
                0
            );
            method_7604(
                var12!.method_379() as {
                    // 822 obf: bootstrap._exr
                    method_165: () => unknown;
                },
                var11,
                0,
                1 / var10!
            );
            method_7605(
                var11!.method_379() as {
                    // 822 obf: bootstrap._exr
                    method_165: () => unknown;
                },
                arg0,
                arg1
            );
            var6.method_382();
        };

        method_7603 = (arg0, arg1: { method_155: () => void; method_379: () => Texture2D | undefined } | undefined): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_457.id, undefined);
            ShaderManager.method_324(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_225, arg0.method_165(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            (
                method_7606 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var15, arg4: boolean) => void) &
                    typeof method_7606
            )(var1, arg1, var13, var15, true);
            var6.method_329();
        };

        method_7604 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_458.id, undefined);
            ShaderManager.method_324(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_225, arg0.method_165(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            var6.gl.uniform2f(var1.method_310(ShaderElement.field_318.id)!, arg2, arg3);
            var1.method_197(ShaderElement.field_317, var9);
            (
                method_7606 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var16, arg4: boolean) => void) &
                    typeof method_7606
            )(var1, arg1, var13, var16, true);
            var6.method_329();
        };

        method_7605 = (arg0, arg1, arg2): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_457.id, undefined);
            ShaderManager.method_324(var1, true);
            let var2 = var6.bindTexture(TextureUnits.field_225, arg1.method_165(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            method_7606(var1, arg2, var14, var17, false);
            var6.method_329();
            var2 = var6.bindTexture(TextureUnits.field_225, arg0.method_165(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            (
                method_7606 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14, arg3: typeof var18, arg4: boolean) => void) &
                    typeof method_7606
            )(var1, arg2, var14, var18, false);
            var6.method_329();
        };

        const method_7606 = (
            arg0: GLProgram,
            arg1:
                | {
                      // 822 obf: bootstrap._eku
                      getWidth: () => number;

                      // 822 obf: bootstrap._ekw
                      getHeight: () => number;
                  }
                | undefined,
            arg2: Float32Array,
            arg3:
                | {
                      // 822 obf: bootstrap._gjv
                      field_532: WebGLBuffer | null;
                      // 822 obf: bootstrap._gjw
                      field_533: WebGLBuffer | null;
                  }
                | undefined,
            arg4: boolean
        ): void => {
            var6.bindOnscreenFramebuffer(arg1);
            let var1: number;
            let var2: number;
            if (arg1 !== null) {
                var1 = arg1!.getWidth();
                var2 = arg1!.getHeight();
            } else {
                var1 = var6.viewportWidth;
                var2 = var6.viewportHeight;
            }
            var6.method_380(0, 0, var1, var2);
            if (arg4) {
                var6.gl.clear(var6.gl.COLOR_BUFFER_BIT);
            }
            var6.setBlendState(false);
            var6.gl.bindBuffer(var6.gl.ARRAY_BUFFER, arg3!.field_532);
            var6.gl.bindBuffer(var6.gl.ELEMENT_ARRAY_BUFFER, arg3!.field_533);
            var6.gl.uniformMatrix4fv(arg0.method_310(ShaderElement.field_243.id)!, false, arg2);
            var6.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, var6.gl.FLOAT, false, 16, 0);
            var6.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, var6.gl.FLOAT, false, 16, 8);
            var6.gl.drawElements(var6.gl.TRIANGLES, 6, var6.gl.UNSIGNED_SHORT, 0);
        };

        this.method_196 = (arg0?: unknown): void => {};
    }
}
