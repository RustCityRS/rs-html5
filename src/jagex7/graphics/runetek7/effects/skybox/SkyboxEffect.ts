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

// 854 obf: bootstrap.rw.a
// 854 obf: bootstrap.rw
export class SkyboxEffect extends Effect {
    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._ofq
    readonly method_259: (arg0: boolean) => unknown;

    // 854 obf: bootstrap._doq
    readonly method_512: (
        arg0: {
            method_608: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_274: (arg0: unknown) => unknown; method_276: (arg0: unknown) => unknown }) => void;
            };
            method_609: (arg0: { method_274: (arg0: number) => unknown; method_276: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._uio
    readonly method_610: (
        arg0: {
            // 854 obf: bootstrap._kfg
            method_128: () => void;

            // 854 obf: bootstrap._kfe
            method_129: () => void;
        },
        arg1: number
    ) => void;

    // 854 obf: bootstrap._uim
    readonly method_611: (arg0: unknown) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap._jf
    readonly method_612: (
        arg0: {
            append: (arg0: {
                field_722: unknown;
                priority: number;
                field_723: unknown;
                field_724: unknown;
                field_725: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 854 obf: bootstrap.rw.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_606: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_607: () => void;
            method_326: () => void;
        };
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1795 ');
        }
        let method_7600: () => number;

        let var3: typeof arg0.field_261;
        let var4 = 0;
        const var5 = {
            field_726: undefined,
            field_727: undefined,
            field_574: -1,
            field_555: -1
        };
        let var6: unknown = undefined;

        super({ field_83: EffectId.field_93 });
        var3 = arg0.field_261;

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
        this.method_118 = (): void => {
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

        const method_7599 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_92(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_96(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_93(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_97(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_91(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_95(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_90(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_94(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.method_259 = (arg0: boolean) => {
            var15.method_64();
            if (arg0) {
                var15.enable(EffectType.field_100);
            }
            return ShaderManager.method_259(ShaderType.field_93.id, var15);
        };

        this.method_512 = function method_4253(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_608(EffectId.field_100);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7600();
            let var4: {} | null | undefined = var5.field_726;
            let var5_2: {} | null | undefined = var5.field_727;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7599(arg1, arg2);
            const var6_2 = this.method_259(var2);
            ShaderManager.method_288(
                var6_2 as {
                    method_277: () => number;
                    method_263: () => unknown;
                    method_273: () => void;
                    method_266: () => void;
                    getID: () => number;
                    method_262: () => unknown;
                    method_271: () => void;
                },
                true
            );
            var3.method_606();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_101.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_162.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_259,
                    (var4 as { method_130: () => unknown }).method_130(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_159.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_162.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_163.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_260,
                    (var5_2 as { method_130: () => unknown }).method_130(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_160.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_163.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_274: (arg0: unknown) => unknown; method_276: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_609(var6_2 as { method_274: (arg0: number) => unknown; method_276: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_161.id),
                method_7600()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_276: (arg0: number) => number }).method_276(ShaderElement.field_220.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_276: (arg0: number) => number }).method_276(ShaderElement.field_221.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_276: (arg0: number) => number }).method_276(ShaderElement.field_222.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_607();
            var3.method_326();
        };

        this.clearInner = (): void => {};

        this.method_131 = (): void => {};

        method_7600 = (): number => {
            if (var5.field_574 < 0) {
                return 0;
            }
            return (var4 - var5.field_574) / (var5.field_555 - var5.field_574);
        };

        this.method_610 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_726 !== undefined) {
                    (var5.field_726 as { method_128: () => void }).method_128();
                }
                (var5.field_726 as
                    | {
                          // 854 obf: bootstrap._kfg
                          method_128: () => void;

                          // 854 obf: bootstrap._kfe
                          method_129: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_726 !== undefined) {
                    (var5.field_726 as { method_129: () => void }).method_129();
                }
                if (var5.field_727 !== undefined) {
                    (var5.field_727 as { method_128: () => void }).method_128();
                }
                var5.field_727 = undefined;
                var5.field_574 = var5.field_555 = -1;
            } else {
                if (var5.field_727 !== undefined) {
                    if (var5.field_726 !== undefined) {
                        (var5.field_726 as { method_128: () => void }).method_128();
                    }
                    var5.field_726 = var5.field_727;
                }
                (var5.field_727 as
                    | {
                          // 854 obf: bootstrap._kfg
                          method_128: () => void;

                          // 854 obf: bootstrap._kfe
                          method_129: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_727 !== undefined) {
                    (var5.field_727 as { method_129: () => void }).method_129();
                }
                var5.field_574 = var4;
                var5.field_555 = var4 + arg1;
            }
        };

        this.method_611 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_291 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_555 > 0 && var4 >= var5.field_555) {
                var5.field_555 = var5.field_574 = -1;
                if (var5.field_726 !== undefined) {
                    (var5.field_726 as { method_128: () => void }).method_128();
                }
                var5.field_726 = var5.field_727;
                var5.field_727 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 854 obf: bootstrap.rw.b._uiq
            field_723: undefined;
            // 854 obf: bootstrap.rw.b._uir
            field_724: undefined;
            // 854 obf: bootstrap.rw.b._uis
            field_725: undefined;
            // 854 obf: bootstrap.rw.b._gaf
            viewTransforms: undefined;
            // 854 obf: bootstrap.yl._bqp
            shaderTypeID: unknown;
            // 854 obf: bootstrap.yl._duv
            field_399: unknown;
            // 854 obf: bootstrap.yl._brv
            drawEyeDepth!: number;
            // 854 obf: bootstrap.yl._gaj
            field_711!: boolean;
            // 854 obf: bootstrap.yl._ozw
            field_712!: number;
            // 854 obf: bootstrap.yl._gak
            field_713!: boolean;

            // 854 obf: bootstrap.rw.b.<init>
            constructor() {
                (BrowserRuntime.method_16 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_723 = undefined;
                this.field_724 = undefined;
                this.field_725 = undefined;
                this.viewTransforms = undefined;
            }

            // 854 obf: bootstrap.rw.b._bcb
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_722: { method_512: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_722.method_512(this.viewTransforms, this.field_723, this.field_724, this.field_725);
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

        const method_7601 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_612 = (
            arg0: {
                append: (arg0: {
                    field_722: {
                        method_118: () => unknown;
                        method_259: (arg0: boolean) => unknown;
                        method_512: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_131: () => unknown;
                        method_610: (arg0: unknown, arg1: number) => unknown;
                        method_611: (arg0: unknown) => unknown;
                        method_291: (arg0: number) => unknown;
                        method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_723: unknown;
                    field_724: unknown;
                    field_725: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_93, method_7601);
            (
                var1 as {
                    field_722:
                        | (Effect & {
                              // 854 obf: bootstrap._dnt
                              method_118: () => void;

                              // 854 obf: bootstrap._ofq
                              method_259: (arg0: boolean) => unknown;

                              // 854 obf: bootstrap._doq
                              method_512: (
                                  arg0: {
                                      method_608: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_274: (arg0: unknown) => unknown;
                                              method_276: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_609: (arg0: {
                                          method_274: (arg0: number) => unknown;
                                          method_276: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 854 obf: bootstrap._czk
                              clearInner: () => void;

                              // 854 obf: bootstrap._czm
                              method_131: () => void;

                              // 854 obf: bootstrap._uio
                              method_610: (
                                  arg0: {
                                      // 854 obf: bootstrap._kfg
                                      method_128: () => void;

                                      // 854 obf: bootstrap._kfe
                                      method_129: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 854 obf: bootstrap._uim
                              method_611: (arg0: unknown) => void;

                              // 854 obf: bootstrap._rz
                              method_291: (arg0: number) => void;

                              // 854 obf: bootstrap._jf
                              method_612: (
                                  arg0: {
                                      append: (arg0: {
                                          field_722: unknown;
                                          priority: number;
                                          field_723: unknown;
                                          field_724: unknown;
                                          field_725: unknown;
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
            ).field_722 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_93;
            (var1 as { field_723: unknown }).field_723 = arg2;
            (var1 as { field_724: unknown }).field_724 = arg3;
            (var1 as { field_725: unknown }).field_725 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_722: {
                        method_118: () => unknown;
                        method_259: (arg0: unknown) => unknown;
                        method_512: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_131: () => unknown;
                        method_610: (arg0: unknown, arg1: unknown) => unknown;
                        method_611: (arg0: unknown) => unknown;
                        method_291: (arg0: unknown) => unknown;
                        method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_723: unknown;
                    field_724: unknown;
                    field_725: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
