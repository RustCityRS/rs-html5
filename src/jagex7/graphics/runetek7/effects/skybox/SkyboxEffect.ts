import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { DrawCommand } from '../../renderer/DrawCommand';
import { DrawCommandPool } from '../../renderer/DrawCommandPool';
import { DrawCommandPriority } from '../../renderer/DrawCommandPriority';
import { DrawCommandType } from '../../renderer/DrawCommandType';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 855 obf: bootstrap.bup.a
// 855 obf: bootstrap.bup
export class SkyboxEffect extends Effect {
    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._oge
    readonly method_391: (arg0: boolean) => unknown;

    // 855 obf: bootstrap._dnx
    readonly method_442: (
        arg0: {
            method_557: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_407: (arg0: unknown) => unknown; method_409: (arg0: unknown) => unknown }) => void;
            };
            method_558: (arg0: { method_407: (arg0: number) => unknown; method_409: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._uij
    readonly method_559: (
        arg0: {
            // 855 obf: bootstrap._kfp
            method_91: () => void;

            // 855 obf: bootstrap._kfo
            method_90: () => void;
        },
        arg1: number
    ) => void;

    // 855 obf: bootstrap._uii
    readonly method_560: (arg0: unknown) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap._it
    readonly method_561: (
        arg0: {
            append: (arg0: {
                field_832: unknown;
                priority: number;
                field_833: unknown;
                field_834: unknown;
                field_835: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 855 obf: bootstrap.bup.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_555: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_556: () => void;
            method_431: () => void;
        };
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('1586 ');
        }
        let method_7609: () => number;

        let var3: typeof arg0.field_129;
        let var4 = 0;
        const var5 = {
            field_836: undefined,
            field_837: undefined,
            field_807: -1,
            field_809: -1
        };
        let var6: unknown = undefined;

        super({ field_662: EffectId.field_710 });
        var3 = arg0.field_129;

        let var7: ArrayBuffer;
        let var8: Float32Array;
        let var9: WebGLBuffer | null;
        let var10: WebGLBuffer | null;
        let var11: WebGLBuffer | null;
        let var12 = mat4.create();
        let var13: number;
        let var14: number;
        const var15 = new EffectList();
        const var16 = vec3.create();
        this.method_371 = (): void => {
            if (var10 === undefined) {
                var9 = var3.gl.createBuffer();
                var7 = new ArrayBuffer(128);
                var8 = new Float32Array(var7);
                var10 = var3.gl.createBuffer();
                let var1 = new ArrayBuffer(12);
                let var2 = new Uint16Array(var1);
                var2[0] = 0;
                var2[1] = 1;
                var2[2] = 3;
                var2[3] = 1;
                var2[4] = 2;
                var2[5] = 3;
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
                var3.gl.bufferData(var3.gl.ELEMENT_ARRAY_BUFFER, var1, var3.gl.STATIC_DRAW);
                var11 = var3.gl.createBuffer();
                var1 = new ArrayBuffer(12);
                var2 = new Uint16Array(var1);
                var2[0] = 0;
                var2[1] = 3;
                var2[2] = 1;
                var2[3] = 1;
                var2[4] = 3;
                var2[5] = 2;
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
                var3.gl.bufferData(var3.gl.ELEMENT_ARRAY_BUFFER, var1, var3.gl.STATIC_DRAW);
            }
        };

        const method_7608 = (arg0: Frustum, arg1: unknown): void => {
            const var1 = var3.viewportWidth;
            const var2 = var3.viewportHeight;
            if (var1 !== var13 || var2 !== var14) {
                var13 = var1;
                var14 = var2;
                var12 = mat4.ortho(0, var1, 0, var2, 0.1, 1e4, var12);
            }
            const var3_2 = 1.5;
            let var4 = 0;
            var8[var4++] = 0;
            var8[var4++] = 0;
            arg0.method_562(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_563(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_564(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_565(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_566(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_567(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_568(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_569(var16);
            (vec3.method_325 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_325)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.method_391 = (arg0: boolean) => {
            var15.method_380();
            if (arg0) {
                var15.enable(EffectType.field_650);
            }
            return ShaderManager.method_391(ShaderType.field_710.id, var15);
        };

        this.method_442 = function method_4272(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_557(EffectId.field_650);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7609();
            let var4: {} | null | undefined = var5.field_836;
            let var5_2: {} | null | undefined = var5.field_837;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7608(arg1, arg2);
            const var6_2 = this.method_391(var2);
            ShaderManager.method_425(
                var6_2 as {
                    method_410: () => number;
                    method_396: () => unknown;
                    method_406: () => void;
                    method_399: () => void;
                    getID: () => number;
                    method_395: () => unknown;
                    method_404: () => void;
                },
                true
            );
            var3.method_555();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_171.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_232.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_109,
                    (var4 as { method_101: () => unknown }).method_101(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_229.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_232.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_233.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_110,
                    (var5_2 as { method_101: () => unknown }).method_101(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_230.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_233.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_407: (arg0: unknown) => unknown; method_409: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_558(var6_2 as { method_407: (arg0: number) => unknown; method_409: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_231.id),
                method_7609()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_409: (arg0: number) => number }).method_409(ShaderElement.field_290.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_409: (arg0: number) => number }).method_409(ShaderElement.field_291.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_409: (arg0: number) => number }).method_409(ShaderElement.field_292.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_556();
            var3.method_431();
        };

        this.clearInner = (): void => {};

        this.method_441 = (): void => {};

        method_7609 = (): number => {
            if (var5.field_807 < 0) {
                return 0;
            }
            return (var4 - var5.field_807) / (var5.field_809 - var5.field_807);
        };

        this.method_559 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_836 !== undefined) {
                    (var5.field_836 as { method_91: () => void }).method_91();
                }
                (var5.field_836 as
                    | {
                          // 855 obf: bootstrap._kfp
                          method_91: () => void;

                          // 855 obf: bootstrap._kfo
                          method_90: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_836 !== undefined) {
                    (var5.field_836 as { method_90: () => void }).method_90();
                }
                if (var5.field_837 !== undefined) {
                    (var5.field_837 as { method_91: () => void }).method_91();
                }
                var5.field_837 = undefined;
                var5.field_807 = var5.field_809 = -1;
            } else {
                if (var5.field_837 !== undefined) {
                    if (var5.field_836 !== undefined) {
                        (var5.field_836 as { method_91: () => void }).method_91();
                    }
                    var5.field_836 = var5.field_837;
                }
                (var5.field_837 as
                    | {
                          // 855 obf: bootstrap._kfp
                          method_91: () => void;

                          // 855 obf: bootstrap._kfo
                          method_90: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_837 !== undefined) {
                    (var5.field_837 as { method_90: () => void }).method_90();
                }
                var5.field_807 = var4;
                var5.field_809 = var4 + arg1;
            }
        };

        this.method_560 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_124 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_809 > 0 && var4 >= var5.field_809) {
                var5.field_809 = var5.field_807 = -1;
                if (var5.field_836 !== undefined) {
                    (var5.field_836 as { method_91: () => void }).method_91();
                }
                var5.field_836 = var5.field_837;
                var5.field_837 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 855 obf: bootstrap.bup.b._uil
            field_833: undefined;
            // 855 obf: bootstrap.bup.b._uin
            field_834: undefined;
            // 855 obf: bootstrap.bup.b._uio
            field_835: undefined;
            // 855 obf: bootstrap.bup.b._gag
            viewTransforms: undefined;
            // 855 obf: bootstrap.ij._bqi
            shaderTypeID: unknown;
            // 855 obf: bootstrap.ij._dub
            field_749: unknown;
            // 855 obf: bootstrap.ij._brl
            drawEyeDepth!: number;
            // 855 obf: bootstrap.ij._gaj
            field_811!: boolean;
            // 855 obf: bootstrap.ij._paw
            field_812!: number;
            // 855 obf: bootstrap.ij._gak
            field_813!: boolean;

            // 855 obf: bootstrap.bup.b.<init>
            constructor() {
                (BrowserRuntime.method_16 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_833 = undefined;
                this.field_834 = undefined;
                this.field_835 = undefined;
                this.viewTransforms = undefined;
            }

            // 855 obf: bootstrap.bup.b._bbz
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_832: { method_442: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_832.method_442(this.viewTransforms, this.field_833, this.field_834, this.field_835);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_7610 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_561 = (
            arg0: {
                append: (arg0: {
                    field_832: {
                        method_371: () => unknown;
                        method_391: (arg0: boolean) => unknown;
                        method_442: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_441: () => unknown;
                        method_559: (arg0: unknown, arg1: number) => unknown;
                        method_560: (arg0: unknown) => unknown;
                        method_124: (arg0: number) => unknown;
                        method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_833: unknown;
                    field_834: unknown;
                    field_835: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_710, method_7610);
            (
                var1 as {
                    field_832:
                        | (Effect & {
                              // 855 obf: bootstrap._dnb
                              method_371: () => void;

                              // 855 obf: bootstrap._oge
                              method_391: (arg0: boolean) => unknown;

                              // 855 obf: bootstrap._dnx
                              method_442: (
                                  arg0: {
                                      method_557: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_407: (arg0: unknown) => unknown;
                                              method_409: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_558: (arg0: {
                                          method_407: (arg0: number) => unknown;
                                          method_409: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 855 obf: bootstrap._czb
                              clearInner: () => void;

                              // 855 obf: bootstrap._czc
                              method_441: () => void;

                              // 855 obf: bootstrap._uij
                              method_559: (
                                  arg0: {
                                      // 855 obf: bootstrap._kfp
                                      method_91: () => void;

                                      // 855 obf: bootstrap._kfo
                                      method_90: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 855 obf: bootstrap._uii
                              method_560: (arg0: unknown) => void;

                              // 855 obf: bootstrap._rw
                              method_124: (arg0: number) => void;

                              // 855 obf: bootstrap._it
                              method_561: (
                                  arg0: {
                                      append: (arg0: {
                                          field_832: unknown;
                                          priority: number;
                                          field_833: unknown;
                                          field_834: unknown;
                                          field_835: unknown;
                                          viewTransforms: unknown;
                                      }) => void;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown,
                                  arg4: unknown
                              ) => void;
                          })
                        | null;
                }
            ).field_832 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_710;
            (var1 as { field_833: unknown }).field_833 = arg2;
            (var1 as { field_834: unknown }).field_834 = arg3;
            (var1 as { field_835: unknown }).field_835 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_832: {
                        method_371: () => unknown;
                        method_391: (arg0: unknown) => unknown;
                        method_442: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_441: () => unknown;
                        method_559: (arg0: unknown, arg1: unknown) => unknown;
                        method_560: (arg0: unknown) => unknown;
                        method_124: (arg0: unknown) => unknown;
                        method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_833: unknown;
                    field_834: unknown;
                    field_835: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
