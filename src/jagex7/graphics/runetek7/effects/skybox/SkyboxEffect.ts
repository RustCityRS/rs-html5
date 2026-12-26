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

// 822 obf: bootstrap.bjl.a
// 822 obf: bootstrap.bjl
export class SkyboxEffect extends Effect {
    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._oaf
    readonly getShader: (arg0: boolean) => unknown;

    // 822 obf: bootstrap._dqx
    readonly method_330: (
        arg0: {
            method_212: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_310: (arg0: unknown) => unknown; method_312: (arg0: unknown) => unknown }) => void;
            };
            method_331: (arg0: { method_310: (arg0: number) => unknown; method_312: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._txr
    readonly method_332: (
        arg0: {
            // 822 obf: bootstrap._kby
            method_156: () => void;

            // 822 obf: bootstrap._kbw
            method_155: () => void;
        },
        arg1: number
    ) => void;

    // 822 obf: bootstrap._txq
    readonly method_333: (arg0: unknown) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap._jd
    readonly method_334: (
        arg0: {
            append: (arg0: {
                field_503: unknown;
                priority: number;
                field_504: unknown;
                field_505: unknown;
                field_506: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 822 obf: bootstrap.bjl.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_327: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_328: () => void;
            method_329: () => void;
        };
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1516 ');
        }
        let method_7596: () => number;

        let var3: typeof arg0.field_236;
        let var4 = 0;
        const var5 = {
            field_507: undefined,
            field_508: undefined,
            field_509: -1,
            field_510: -1
        };
        let var6: unknown = undefined;

        super({ field_477: EffectId.field_389 });
        var3 = arg0.field_236;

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
        this.method_277 = (): void => {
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

        const method_7595 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_335(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_336(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_337(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_338(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_339(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_340(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_341(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_342(var16);
            (vec3.method_226 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_226)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.getShader = (arg0: boolean) => {
            var15.method_33();
            if (arg0) {
                var15.enable(EffectType.field_149);
            }
            return ShaderManager.getShader(ShaderType.field_389.id, var15);
        };

        this.method_330 = function method_4161(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_212(EffectId.field_149);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7596();
            let var4: {} | null | undefined = var5.field_507;
            let var5_2: {} | null | undefined = var5.field_508;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7595(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.method_324(
                var6_2 as {
                    method_313: () => number;
                    method_299: () => unknown;
                    method_309: () => void;
                    method_302: () => void;
                    getID: () => number;
                    method_198: () => unknown;
                    method_307: () => void;
                },
                true
            );
            var3.method_327();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_243.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_304.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_230,
                    (var4 as { method_165: () => unknown }).method_165(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_301.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_304.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_305.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_231,
                    (var5_2 as { method_165: () => unknown }).method_165(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_302.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_305.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_310: (arg0: unknown) => unknown; method_312: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_331(var6_2 as { method_310: (arg0: number) => unknown; method_312: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_303.id),
                method_7596()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_312: (arg0: number) => number }).method_312(ShaderElement.field_362.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_312: (arg0: number) => number }).method_312(ShaderElement.field_363.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_312: (arg0: number) => number }).method_312(ShaderElement.field_364.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_328();
            var3.method_329();
        };

        this.clearInner = (): void => {};

        this.method_292 = (): void => {};

        method_7596 = (): number => {
            if (var5.field_509 < 0) {
                return 0;
            }
            return (var4 - var5.field_509) / (var5.field_510 - var5.field_509);
        };

        this.method_332 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_507 !== undefined) {
                    (var5.field_507 as { method_156: () => void }).method_156();
                }
                (var5.field_507 as
                    | {
                          // 822 obf: bootstrap._kby
                          method_156: () => void;

                          // 822 obf: bootstrap._kbw
                          method_155: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_507 !== undefined) {
                    (var5.field_507 as { method_155: () => void }).method_155();
                }
                if (var5.field_508 !== undefined) {
                    (var5.field_508 as { method_156: () => void }).method_156();
                }
                var5.field_508 = undefined;
                var5.field_509 = var5.field_510 = -1;
            } else {
                if (var5.field_508 !== undefined) {
                    if (var5.field_507 !== undefined) {
                        (var5.field_507 as { method_156: () => void }).method_156();
                    }
                    var5.field_507 = var5.field_508;
                }
                (var5.field_508 as
                    | {
                          // 822 obf: bootstrap._kby
                          method_156: () => void;

                          // 822 obf: bootstrap._kbw
                          method_155: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_508 !== undefined) {
                    (var5.field_508 as { method_155: () => void }).method_155();
                }
                var5.field_509 = var4;
                var5.field_510 = var4 + arg1;
            }
        };

        this.method_333 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_196 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_510 > 0 && var4 >= var5.field_510) {
                var5.field_510 = var5.field_509 = -1;
                if (var5.field_507 !== undefined) {
                    (var5.field_507 as { method_156: () => void }).method_156();
                }
                var5.field_507 = var5.field_508;
                var5.field_508 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 822 obf: bootstrap.bjl.b._txs
            field_504: undefined;
            // 822 obf: bootstrap.bjl.b._txt
            field_505: undefined;
            // 822 obf: bootstrap.bjl.b._txv
            field_506: undefined;
            // 822 obf: bootstrap.bjl.b._gbr
            viewTransforms: undefined;
            // 822 obf: bootstrap.nf._bqi
            shaderTypeID: unknown;
            // 822 obf: bootstrap.nf._dxe
            field_480: unknown;
            // 822 obf: bootstrap.nf._brl
            drawEyeDepth!: number;
            // 822 obf: bootstrap.nf._gbt
            field_482!: boolean;
            // 822 obf: bootstrap.nf._osy
            field_483!: number;
            // 822 obf: bootstrap.nf._gbu
            field_484!: boolean;

            // 822 obf: bootstrap.bjl.b.<init>
            constructor() {
                (BrowserRuntime.method_16 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_504 = undefined;
                this.field_505 = undefined;
                this.field_506 = undefined;
                this.viewTransforms = undefined;
            }

            // 822 obf: bootstrap.bjl.b._bcg
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_503: { method_330: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_503.method_330(this.viewTransforms, this.field_504, this.field_505, this.field_506);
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

        const method_7597 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_334 = (
            arg0: {
                append: (arg0: {
                    field_503: {
                        method_277: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        method_330: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_292: () => unknown;
                        method_332: (arg0: unknown, arg1: number) => unknown;
                        method_333: (arg0: unknown) => unknown;
                        method_196: (arg0: number) => unknown;
                        method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_504: unknown;
                    field_505: unknown;
                    field_506: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_389, method_7597);
            (
                var1 as {
                    field_503:
                        | (Effect & {
                              // 822 obf: bootstrap._dqd
                              method_277: () => void;

                              // 822 obf: bootstrap._oaf
                              getShader: (arg0: boolean) => unknown;

                              // 822 obf: bootstrap._dqx
                              method_330: (
                                  arg0: {
                                      method_212: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_310: (arg0: unknown) => unknown;
                                              method_312: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_331: (arg0: {
                                          method_310: (arg0: number) => unknown;
                                          method_312: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 822 obf: bootstrap._cyt
                              clearInner: () => void;

                              // 822 obf: bootstrap._cyu
                              method_292: () => void;

                              // 822 obf: bootstrap._txr
                              method_332: (
                                  arg0: {
                                      // 822 obf: bootstrap._kby
                                      method_156: () => void;

                                      // 822 obf: bootstrap._kbw
                                      method_155: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 822 obf: bootstrap._txq
                              method_333: (arg0: unknown) => void;

                              // 822 obf: bootstrap._rt
                              method_196: (arg0: number) => void;

                              // 822 obf: bootstrap._jd
                              method_334: (
                                  arg0: {
                                      append: (arg0: {
                                          field_503: unknown;
                                          priority: number;
                                          field_504: unknown;
                                          field_505: unknown;
                                          field_506: unknown;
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
            ).field_503 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_389;
            (var1 as { field_504: unknown }).field_504 = arg2;
            (var1 as { field_505: unknown }).field_505 = arg3;
            (var1 as { field_506: unknown }).field_506 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_503: {
                        method_277: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        method_330: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_292: () => unknown;
                        method_332: (arg0: unknown, arg1: unknown) => unknown;
                        method_333: (arg0: unknown) => unknown;
                        method_196: (arg0: unknown) => unknown;
                        method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_504: unknown;
                    field_505: unknown;
                    field_506: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
