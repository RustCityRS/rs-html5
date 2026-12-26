import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { QuadBuffers } from '../../renderer/QuadBuffers';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: e.dgg.a
// 822 obf: e.dgg
export class CutoutEffect extends Effect {
    // 822 obf: e._cjq
    readonly method_5592: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: e._internal_cjr
    override readonly clearInner: () => void;

    // 822 obf: e._cjs
    readonly method_5537: () => void;

    // 822 obf: e.bind
    readonly bind: (arg0: GLProgram) => void;

    // 822 obf: e._cju
    readonly perform: (
        arg0: {
            // 822 obf: e._gbs
            getTextureId: () => unknown;
        },
        arg1: {
            // 822 obf: e._ke
            getWidth: () => number;

            // 822 obf: e._kg
            getHeight: () => number;
        }
    ) => void;

    // 822 obf: e._bfc
    readonly mainLogic: (arg0?: unknown) => void;

    // 822 obf: e.dgg.<init>
    constructor(arg0: {
        // 822 obf: e._bi
        field_7407: {
            method_5528: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            viewportWidth: number;
            viewportHeight: number;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_5529: () => void;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        let method_8057: (
            arg0: {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            arg1: { incRefCount: () => void; getColorTexture: () => unknown } | undefined
        ) => void;
        let method_8058: (
            arg0: {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_8059: (
            arg0: {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            arg1: {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            arg2: {
                // 822 obf: e._ke
                getWidth: () => number;

                // 822 obf: e._kg
                getHeight: () => number;
            }
        ) => void;

        const var5 = 20;
        let var6: typeof arg0.field_7407;
        const var7 = new Float32Array(4);
        const var8 = new Float32Array(4);
        const var9 = new Float32Array(4);
        let var10: number | undefined = undefined;
        let var11:
            | {
                  // 822 obf: e._qcr
                  incRefCount: () => void;

                  // 822 obf: e._fpv
                  getColorTexture: () => unknown;
              }
            | undefined = undefined;
        let var12:
            | {
                  // 822 obf: e._qcr
                  incRefCount: () => void;

                  // 822 obf: e._fpv
                  getColorTexture: () => unknown;
              }
            | undefined = undefined;
        const var13 = mat4_.create();
        const var14 = mat4_.create();
        let var15: { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null } | undefined = undefined;
        let var16: { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null } | undefined = undefined;
        let var17: { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null } | undefined = undefined;
        let var18: unknown;
        if (arg0.field_7407 === undefined) {
            throw new Error('1583 ');
        }
        super({ field_7429: EffectId.field_7214 });
        var6 = arg0.field_7407;

        this.method_5592 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            var8[0] = arg0;
            var8[1] = arg1;
            var8[2] = arg2;
            var8[3] = arg3;
        };

        this.clearInner = (): void => {};

        this.method_5537 = (): void => {};

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled()) {
                arg0.setUniform(ShaderElement.field_7285, var8);
            } else {
                arg0.setUniform(ShaderElement.field_7285, var7);
            }
        };

        this.perform = (arg0, arg1): void => {
            {
                throw new Error('1584 ');
            }
            const var1_2 = var8[2] * 2 + var5 * 2;
            if (var10 !== var1_2) {
                var10 = var1_2;
                var9[0] = var10! / 2;
                var9[1] = var10! / 2;
                var9[2] = var8[2];
                var9[3] = var5 / 2;
                var11 = var6.method_5528(var10, var10, false, false, false) as
                    | {
                          // 822 obf: e._qcr
                          incRefCount: () => void;

                          // 822 obf: e._fpv
                          getColorTexture: () => unknown;
                      }
                    | undefined;
                var11!.incRefCount();
                var12 = var6.method_5528(var10, var10, false, false, false) as
                    | {
                          // 822 obf: e._qcr
                          incRefCount: () => void;

                          // 822 obf: e._fpv
                          getColorTexture: () => unknown;
                      }
                    | undefined;
                var12!.incRefCount();
                const var2_2 = var6.viewportWidth;
                const var3_2 = var6.viewportHeight;
                (
                    mat4_.ortho as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: typeof var10,
                        arg4: number,
                        arg5: number,
                        arg6: typeof var13
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4_.ortho
                )(0, var10!, 0, var10, 0.1, 5e3, var13);
                mat4_.ortho(0, var2_2, 0, var3_2, 0.1, 5e3, var14);
                const var4 = (var8[0] - var8[2] - var5) / var2_2;
                const var5_2 = (var8[1] - var8[2] - var5) / var3_2;
                const var6_2 = (var8[0] + var8[2] + var5) / var2_2;
                const var7 = (var8[1] + var8[2] + var5) / var3_2;
                var15 = (
                    QuadBuffers.method_5514 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number
                    ) => { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_5514
                )(var6, 0, 0, var10!, var10, var4, var5_2, var6_2, var7);
                var16 = (
                    QuadBuffers.method_5514 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_5514
                )(var6, 0, 0, var10!, var10);
                var17 = QuadBuffers.method_5514(var6, 0, 0, var2_2, var3_2);
                var18 = (
                    QuadBuffers.method_5514 as ((
                        arg0: typeof var6,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: typeof var10
                    ) => { field_7417: WebGLBuffer | null; field_7418: WebGLBuffer | null }) &
                        typeof QuadBuffers.method_5514
                )(var6, var8[0] - var8[2] - var5, var8[1] - var8[2] - var5, var10!, var10);
            }
            var6.enableDepth();
            method_8057(arg0, var11);
            method_8058(
                var11!.getColorTexture() as {
                    // 822 obf: e._gbs
                    getTextureId: () => unknown;
                },
                var12,
                1 / var10!,
                0
            );
            method_8058(
                var12!.getColorTexture() as {
                    // 822 obf: e._gbs
                    getTextureId: () => unknown;
                },
                var11,
                0,
                1 / var10!
            );
            method_8059(
                var11!.getColorTexture() as {
                    // 822 obf: e._gbs
                    getTextureId: () => unknown;
                },
                arg0,
                arg1
            );
            var6.disableDepth();
        };

        method_8057 = (arg0, arg1: { incRefCount: () => void; getColorTexture: () => unknown } | undefined): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7385.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_7437, arg0.getTextureId(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
            (
                method_8060 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var15, arg4: boolean) => void) &
                    typeof method_8060
            )(var1, arg1, var13, var15, true);
            var6.method_5529();
        };

        method_8058 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7386.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var6.bindTexture(TextureUnits.field_7437, arg0.getTextureId(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
            var6.gl.uniform2f(var1.method_5500(ShaderElement.field_7286.id)!, arg2, arg3);
            var1.setUniform(ShaderElement.field_7285, var9);
            (
                method_8060 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var13, arg3: typeof var16, arg4: boolean) => void) &
                    typeof method_8060
            )(var1, arg1, var13, var16, true);
            var6.method_5529();
        };

        method_8059 = (arg0, arg1, arg2): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7385.id, undefined);
            ShaderManager.bindShader(var1, true);
            let var2 = var6.bindTexture(TextureUnits.field_7437, arg1.getTextureId(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
            method_8060(var1, arg2, var14, var17, false);
            var6.method_5529();
            var2 = var6.bindTexture(TextureUnits.field_7437, arg0.getTextureId(), var6.gl.TEXTURE_2D);
            var6.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
            (
                method_8060 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14, arg3: typeof var18, arg4: boolean) => void) &
                    typeof method_8060
            )(var1, arg2, var14, var18, false);
            var6.method_5529();
        };

        const method_8060 = (
            arg0: GLProgram,
            arg1:
                | {
                      // 822 obf: e._ke
                      getWidth: () => number;

                      // 822 obf: e._kg
                      getHeight: () => number;
                  }
                | undefined,
            arg2: Float32Array,
            arg3:
                | {
                      // 822 obf: e._cn
                      field_7417: WebGLBuffer | null;
                      // 822 obf: e._cq
                      field_7418: WebGLBuffer | null;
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
            var6.setViewport(0, 0, var1, var2);
            if (arg4) {
                var6.gl.clear(var6.gl.COLOR_BUFFER_BIT);
            }
            var6.setBlendState(false);
            var6.gl.bindBuffer(var6.gl.ARRAY_BUFFER, arg3!.field_7417);
            var6.gl.bindBuffer(var6.gl.ELEMENT_ARRAY_BUFFER, arg3!.field_7418);
            var6.gl.uniformMatrix4fv(arg0.method_5500(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var6.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var6.gl.FLOAT, false, 16, 0);
            var6.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var6.gl.FLOAT, false, 16, 8);
            var6.gl.drawElements(var6.gl.TRIANGLES, 6, var6.gl.UNSIGNED_SHORT, 0);
        };

        this.mainLogic = (arg0?: unknown): void => {};
    }
}
