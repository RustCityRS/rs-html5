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

// 855 obf: bootstrap.ir.a
// 855 obf: bootstrap.ir
export class CutoutEffect extends Effect {
    // 855 obf: bootstrap._ggw
    readonly method_588: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: bootstrap._dnx
    readonly method_442: (
        arg0: {
            // 855 obf: bootstrap._eub
            method_101: () => unknown;
        },
        arg1: {
            // 855 obf: bootstrap._ehq
            getWidth: () => number;

            // 855 obf: bootstrap._ehs
            getHeight: () => number;
        }
    ) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0?: unknown) => void;

    // 855 obf: bootstrap.ir.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_180: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            viewportWidth: number;
            viewportHeight: number;
            method_429: () => void;
            method_430: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_431: () => void;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        let method_7625: (
            arg0: {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            arg1: Framebuffer | undefined
        ) => void;
        let method_7626: (
            arg0: {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_7627: (
            arg0: {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            arg1: {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            arg2: {
                // 855 obf: bootstrap._ehq
                getWidth: () => number;

                // 855 obf: bootstrap._ehs
                getHeight: () => number;
            }
        ) => void;

        const var5 = 20;
        let var6: typeof arg0.field_129;
        const var7 = new Float32Array(4);
        const var8 = new Float32Array(4);
        const var9 = new Float32Array(4);
        let var10: number | undefined = undefined;
        let var11: Framebuffer | undefined = undefined;
        let var12: Framebuffer | undefined = undefined;
        const var13 = mat4.create();
        const var14 = mat4.create();
        let var15: { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null } | undefined = undefined;
        let var16: { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null } | undefined = undefined;
        let var17: { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null } | undefined = undefined;
        let var18: unknown;
        if (arg0.field_129 === undefined) {
            throw new Error('1322 ');
        }
        super({ field_662: EffectId.field_634 });
        var6 = arg0.field_129;

        this.method_588 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            var8[0] = arg0;
            var8[1] = arg1;
            var8[2] = arg2;
            var8[3] = arg3;
        };

        this.clearInner = (): void => {};

        this.method_441 = (): void => {};

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.method_413(ShaderElement.field_245, var8);
            } else {
                arg0.method_413(ShaderElement.field_245, var7);
            }
        };

        this.method_442 = (arg0, arg1): void => {
            {
                throw new Error('1323 ');
            }
            const var1_2 = var8[2] * 2 + var5 * 2;
            if (var10 !== var1_2) {
                var10 = var1_2;
                var9[0] = var10! / 2;
                var9[1] = var10! / 2;
                var9[2] = var8[2];
                var9[3] = var5 / 2;
                var11 = var6.method_180(var10, var10, false, false, false);
                var11!.method_90();
                var12 = var6.method_180(var10, var10, false, false, false);
                var12!.method_90();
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
                    QuadBuffers.method_382 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number
                    ) => { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_382
                )(var6, 0, 0, var10!, var10, var4, var5_2, var6_2, var7);
                var16 = (
                    QuadBuffers.method_382 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_382
                )(var6, 0, 0, var10!, var10);
                var17 = QuadBuffers.method_382(var6, 0, 0, var2_2, var3_2);
                var18 = (
                    QuadBuffers.method_382 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_664: WebGLBuffer | null; field_665: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_382
                )(var6, var8[0] - var8[2] - var5, var8[1] - var8[2] - var5, var10!, var10);
            }
            var6.method_429();
            method_7625(arg0, var11);
            method_7626(
                var11!.method_428() as {
                    // 855 obf: bootstrap._eub
                    method_101: () => unknown;
                },
                var12,
                1 / var10!,
                0
            );
            method_7626(
                var12!.method_428() as {
                    // 855 obf: bootstrap._eub
                    method_101: () => unknown;
                },
                var11,
                0,
                1 / var10!
            );
            method_7627(
                var11!.method_428() as {
                    // 855 obf: bootstrap._eub
                    method_101: () => unknown;
                },
                arg0,
                arg1
            );
            var6.method_430();
        };

        method_7625 = (arg0, arg1: { method_90: () => void; method_428: () => Texture2D | undefined } | undefined): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_703.id, undefined);
            ShaderManager.method_425(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_104, arg0.method_101(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            (
                method_7628 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var15, arg4: boolean) => void) &
                    typeof method_7628
            )(var1, arg1, var13, var15, true);
            var6.method_431();
        };

        method_7626 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_704.id, undefined);
            ShaderManager.method_425(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_104, arg0.method_101(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            var6.gl.uniform2f(var1.method_407(ShaderElement.field_246.id)!, arg2, arg3);
            var1.method_413(ShaderElement.field_245, var9);
            (
                method_7628 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var16, arg4: boolean) => void) &
                    typeof method_7628
            )(var1, arg1, var13, var16, true);
            var6.method_431();
        };

        method_7627 = (arg0, arg1, arg2): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_703.id, undefined);
            ShaderManager.method_425(var1, true);
            let var2 = var6.bindTexture(TextureUnits.field_104, arg1.method_101(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            method_7628(var1, arg2, var14, var17, false);
            var6.method_431();
            var2 = var6.bindTexture(TextureUnits.field_104, arg0.method_101(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            (
                method_7628 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14, arg3: typeof var18, arg4: boolean) => void) &
                    typeof method_7628
            )(var1, arg2, var14, var18, false);
            var6.method_431();
        };

        const method_7628 = (
            arg0: GLProgram,
            arg1:
                | {
                      // 855 obf: bootstrap._ehq
                      getWidth: () => number;

                      // 855 obf: bootstrap._ehs
                      getHeight: () => number;
                  }
                | undefined,
            arg2: Float32Array,
            arg3:
                | {
                      // 855 obf: bootstrap._gip
                      field_664: WebGLBuffer | null;
                      // 855 obf: bootstrap._giq
                      field_665: WebGLBuffer | null;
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
            var6.method_203(0, 0, var1, var2);
            if (arg4) {
                var6.gl.clear(var6.gl.COLOR_BUFFER_BIT);
            }
            var6.setBlendState(false);
            var6.gl.bindBuffer(var6.gl.ARRAY_BUFFER, arg3!.field_664);
            var6.gl.bindBuffer(var6.gl.ELEMENT_ARRAY_BUFFER, arg3!.field_665);
            var6.gl.uniformMatrix4fv(arg0.method_407(ShaderElement.field_171.id)!, false, arg2);
            var6.gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_290.id), 2, var6.gl.FLOAT, false, 16, 0);
            var6.gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_297.id), 2, var6.gl.FLOAT, false, 16, 8);
            var6.gl.drawElements(var6.gl.TRIANGLES, 6, var6.gl.UNSIGNED_SHORT, 0);
        };

        this.method_124 = (arg0?: unknown): void => {};
    }
}
