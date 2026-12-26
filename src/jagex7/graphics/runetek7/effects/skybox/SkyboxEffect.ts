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

// 780 obf: bootstrap.bhs.a
// 780 obf: bootstrap.bhs
export class SkyboxEffect extends Effect {
    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._nll
    readonly method_555: (arg0: boolean) => unknown;

    // 780 obf: bootstrap._dpb
    readonly method_505: (
        arg0: {
            method_703: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_149: (arg0: unknown) => unknown; method_151: (arg0: unknown) => unknown }) => void;
            };
            method_704: (arg0: { method_149: (arg0: number) => unknown; method_151: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._sxx
    readonly method_705: (
        arg0: {
            // 780 obf: bootstrap._juj
            method_582: () => void;

            // 780 obf: bootstrap._juh
            method_574: () => void;
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap._sxw
    readonly method_706: (arg0: unknown) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap._ih
    readonly method_707: (
        arg0: {
            append: (arg0: {
                field_912: unknown;
                priority: number;
                field_913: unknown;
                field_914: unknown;
                field_915: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 780 obf: bootstrap.bhs.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_701: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_702: () => void;
            method_571: () => void;
        };
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('1373 ');
        }
        let method_7419: () => number;

        let var3: typeof arg0.field_266;
        let var4 = 0;
        const var5 = {
            field_916: undefined,
            field_917: undefined,
            field_821: -1,
            field_823: -1
        };
        let var6: unknown = undefined;

        super({ field_397: EffectId.field_391 });
        var3 = arg0.field_266;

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
        this.method_170 = (): void => {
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

        const method_7418 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_708(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_709(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_710(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_711(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_712(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_713(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_714(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_715(var16);
            (vec3.method_23 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_23)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.method_555 = (arg0: boolean) => {
            var15.method_179();
            if (arg0) {
                var15.enable(EffectType.field_313);
            }
            return ShaderManager.method_555(ShaderType.field_391.id, var15);
        };

        this.method_505 = function method_4195(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_703(EffectId.field_313);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7419();
            let var4: {} | null | undefined = var5.field_916;
            let var5_2: {} | null | undefined = var5.field_917;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7418(arg1, arg2);
            const var6_2 = this.method_555(var2);
            ShaderManager.method_564(
                var6_2 as {
                    method_152: () => number;
                    method_138: () => unknown;
                    method_148: () => void;
                    method_141: () => void;
                    getID: () => number;
                    method_137: () => unknown;
                    method_146: () => void;
                },
                true
            );
            var3.method_701();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_63.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_124.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_813,
                    (var4 as { method_573: () => unknown }).method_573(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_121.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_124.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_125.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_814,
                    (var5_2 as { method_573: () => unknown }).method_573(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_122.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_125.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_149: (arg0: unknown) => unknown; method_151: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_704(var6_2 as { method_149: (arg0: number) => unknown; method_151: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_123.id),
                method_7419()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_151: (arg0: number) => number }).method_151(ShaderElement.field_182.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_151: (arg0: number) => number }).method_151(ShaderElement.field_183.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_151: (arg0: number) => number }).method_151(ShaderElement.field_184.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_702();
            var3.method_571();
        };

        this.clearInner = (): void => {};

        this.method_264 = (): void => {};

        method_7419 = (): number => {
            if (var5.field_821 < 0) {
                return 0;
            }
            return (var4 - var5.field_821) / (var5.field_823 - var5.field_821);
        };

        this.method_705 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_916 !== undefined) {
                    (var5.field_916 as { method_582: () => void }).method_582();
                }
                (var5.field_916 as
                    | {
                          // 780 obf: bootstrap._juj
                          method_582: () => void;

                          // 780 obf: bootstrap._juh
                          method_574: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_916 !== undefined) {
                    (var5.field_916 as { method_574: () => void }).method_574();
                }
                if (var5.field_917 !== undefined) {
                    (var5.field_917 as { method_582: () => void }).method_582();
                }
                var5.field_917 = undefined;
                var5.field_821 = var5.field_823 = -1;
            } else {
                if (var5.field_917 !== undefined) {
                    if (var5.field_916 !== undefined) {
                        (var5.field_916 as { method_582: () => void }).method_582();
                    }
                    var5.field_916 = var5.field_917;
                }
                (var5.field_917 as
                    | {
                          // 780 obf: bootstrap._juj
                          method_582: () => void;

                          // 780 obf: bootstrap._juh
                          method_574: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_917 !== undefined) {
                    (var5.field_917 as { method_574: () => void }).method_574();
                }
                var5.field_821 = var4;
                var5.field_823 = var4 + arg1;
            }
        };

        this.method_706 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_567 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_823 > 0 && var4 >= var5.field_823) {
                var5.field_823 = var5.field_821 = -1;
                if (var5.field_916 !== undefined) {
                    (var5.field_916 as { method_582: () => void }).method_582();
                }
                var5.field_916 = var5.field_917;
                var5.field_917 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 780 obf: bootstrap.bhs.b._sxz
            field_913: undefined;
            // 780 obf: bootstrap.bhs.b._syb
            field_914: undefined;
            // 780 obf: bootstrap.bhs.b._syd
            field_915: undefined;
            // 780 obf: bootstrap.bhs.b._fwj
            viewTransforms: undefined;
            // 780 obf: bootstrap.gi._bqb
            shaderTypeID: unknown;
            // 780 obf: bootstrap.gi._duw
            field_793: unknown;
            // 780 obf: bootstrap.gi._brh
            drawEyeDepth!: number;
            // 780 obf: bootstrap.gi._fwm
            field_909!: boolean;
            // 780 obf: bootstrap.gi._ofu
            field_910!: number;
            // 780 obf: bootstrap.gi._fwn
            field_911!: boolean;

            // 780 obf: bootstrap.bhs.b.<init>
            constructor() {
                (BrowserRuntime.method_16 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_913 = undefined;
                this.field_914 = undefined;
                this.field_915 = undefined;
                this.viewTransforms = undefined;
            }

            // 780 obf: bootstrap.bhs.b._bce
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_912: { method_505: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_912.method_505(this.viewTransforms, this.field_913, this.field_914, this.field_915);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_7420 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_707 = (
            arg0: {
                append: (arg0: {
                    field_912: {
                        method_170: () => unknown;
                        method_555: (arg0: boolean) => unknown;
                        method_505: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_264: () => unknown;
                        method_705: (arg0: unknown, arg1: number) => unknown;
                        method_706: (arg0: unknown) => unknown;
                        method_567: (arg0: number) => unknown;
                        method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_913: unknown;
                    field_914: unknown;
                    field_915: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_391, method_7420);
            (
                var1 as {
                    field_912:
                        | (Effect & {
                              // 780 obf: bootstrap._doe
                              method_170: () => void;

                              // 780 obf: bootstrap._nll
                              method_555: (arg0: boolean) => unknown;

                              // 780 obf: bootstrap._dpb
                              method_505: (
                                  arg0: {
                                      method_703: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_149: (arg0: unknown) => unknown;
                                              method_151: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_704: (arg0: {
                                          method_149: (arg0: number) => unknown;
                                          method_151: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 780 obf: bootstrap._cxi
                              clearInner: () => void;

                              // 780 obf: bootstrap._cxj
                              method_264: () => void;

                              // 780 obf: bootstrap._sxx
                              method_705: (
                                  arg0: {
                                      // 780 obf: bootstrap._juj
                                      method_582: () => void;

                                      // 780 obf: bootstrap._juh
                                      method_574: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 780 obf: bootstrap._sxw
                              method_706: (arg0: unknown) => void;

                              // 780 obf: bootstrap._rn
                              method_567: (arg0: number) => void;

                              // 780 obf: bootstrap._ih
                              method_707: (
                                  arg0: {
                                      append: (arg0: {
                                          field_912: unknown;
                                          priority: number;
                                          field_913: unknown;
                                          field_914: unknown;
                                          field_915: unknown;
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
            ).field_912 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_391;
            (var1 as { field_913: unknown }).field_913 = arg2;
            (var1 as { field_914: unknown }).field_914 = arg3;
            (var1 as { field_915: unknown }).field_915 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_912: {
                        method_170: () => unknown;
                        method_555: (arg0: unknown) => unknown;
                        method_505: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_264: () => unknown;
                        method_705: (arg0: unknown, arg1: unknown) => unknown;
                        method_706: (arg0: unknown) => unknown;
                        method_567: (arg0: unknown) => unknown;
                        method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_913: unknown;
                    field_914: unknown;
                    field_915: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
