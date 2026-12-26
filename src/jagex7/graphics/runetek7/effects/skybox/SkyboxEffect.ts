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

// 789 obf: bootstrap.rf.a
// 789 obf: bootstrap.rf
export class SkyboxEffect extends Effect {
    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._nsm
    readonly getShader: (arg0: boolean) => unknown;

    // 789 obf: bootstrap._dpj
    readonly method_516: (
        arg0: {
            method_643: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_488: (arg0: unknown) => unknown; method_490: (arg0: unknown) => unknown }) => void;
            };
            method_644: (arg0: { method_488: (arg0: number) => unknown; method_490: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._tje
    readonly method_645: (
        arg0: {
            // 789 obf: bootstrap._jxf
            method_167: () => void;

            // 789 obf: bootstrap._jxe
            method_166: () => void;
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap._tjd
    readonly method_646: (arg0: unknown) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap._ir
    readonly method_647: (
        arg0: {
            append: (arg0: {
                field_751: unknown;
                priority: number;
                field_752: unknown;
                field_753: unknown;
                field_754: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 789 obf: bootstrap.rf.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_641: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_642: () => void;
            method_511: () => void;
        };
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('1199 ');
        }
        let method_7467: () => number;

        let var3: typeof arg0.field_259;
        let var4 = 0;
        const var5 = {
            field_755: undefined,
            field_756: undefined,
            field_710: -1,
            field_712: -1
        };
        let var6: unknown = undefined;

        super({ field_628: EffectId.field_546 });
        var3 = arg0.field_259;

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
        this.method_451 = (): void => {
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

        const method_7466 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_648(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_649(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_650(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_651(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_652(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_653(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_654(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_655(var16);
            (vec3.method_370 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_370)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.getShader = (arg0: boolean) => {
            var15.method_444();
            if (arg0) {
                var15.enable(EffectType.field_553);
            }
            return ShaderManager.getShader(ShaderType.field_546.id, var15);
        };

        this.method_516 = function method_4197(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_643(EffectId.field_553);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7467();
            let var4: {} | null | undefined = var5.field_755;
            let var5_2: {} | null | undefined = var5.field_756;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7466(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.method_507(
                var6_2 as {
                    method_491: () => number;
                    method_477: () => unknown;
                    method_487: () => void;
                    method_480: () => void;
                    getID: () => number;
                    method_476: () => unknown;
                    method_485: () => void;
                },
                true
            );
            var3.method_641();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_340.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_401.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_257,
                    (var4 as { method_178: () => unknown }).method_178(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_398.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_401.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_402.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_258,
                    (var5_2 as { method_178: () => unknown }).method_178(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_399.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_402.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_488: (arg0: unknown) => unknown; method_490: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_644(var6_2 as { method_488: (arg0: number) => unknown; method_490: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_400.id),
                method_7467()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_490: (arg0: number) => number }).method_490(ShaderElement.field_459.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_490: (arg0: number) => number }).method_490(ShaderElement.field_460.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_490: (arg0: number) => number }).method_490(ShaderElement.field_461.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_642();
            var3.method_511();
        };

        this.clearInner = (): void => {};

        this.method_515 = (): void => {};

        method_7467 = (): number => {
            if (var5.field_710 < 0) {
                return 0;
            }
            return (var4 - var5.field_710) / (var5.field_712 - var5.field_710);
        };

        this.method_645 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_755 !== undefined) {
                    (var5.field_755 as { method_167: () => void }).method_167();
                }
                (var5.field_755 as
                    | {
                          // 789 obf: bootstrap._jxf
                          method_167: () => void;

                          // 789 obf: bootstrap._jxe
                          method_166: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_755 !== undefined) {
                    (var5.field_755 as { method_166: () => void }).method_166();
                }
                if (var5.field_756 !== undefined) {
                    (var5.field_756 as { method_167: () => void }).method_167();
                }
                var5.field_756 = undefined;
                var5.field_710 = var5.field_712 = -1;
            } else {
                if (var5.field_756 !== undefined) {
                    if (var5.field_755 !== undefined) {
                        (var5.field_755 as { method_167: () => void }).method_167();
                    }
                    var5.field_755 = var5.field_756;
                }
                (var5.field_756 as
                    | {
                          // 789 obf: bootstrap._jxf
                          method_167: () => void;

                          // 789 obf: bootstrap._jxe
                          method_166: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_756 !== undefined) {
                    (var5.field_756 as { method_166: () => void }).method_166();
                }
                var5.field_710 = var4;
                var5.field_712 = var4 + arg1;
            }
        };

        this.method_646 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_142 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_712 > 0 && var4 >= var5.field_712) {
                var5.field_712 = var5.field_710 = -1;
                if (var5.field_755 !== undefined) {
                    (var5.field_755 as { method_167: () => void }).method_167();
                }
                var5.field_755 = var5.field_756;
                var5.field_756 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 789 obf: bootstrap.rf.b._tjf
            field_752: undefined;
            // 789 obf: bootstrap.rf.b._tjg
            field_753: undefined;
            // 789 obf: bootstrap.rf.b._tjh
            field_754: undefined;
            // 789 obf: bootstrap.rf.b._fzb
            viewTransforms: undefined;
            // 789 obf: bootstrap.bqf._bqh
            shaderTypeID: unknown;
            // 789 obf: bootstrap.bqf._dvk
            field_703: unknown;
            // 789 obf: bootstrap.bqf._brj
            drawEyeDepth!: number;
            // 789 obf: bootstrap.bqf._fzd
            field_737!: boolean;
            // 789 obf: bootstrap.bqf._olo
            field_738!: number;
            // 789 obf: bootstrap.bqf._fzf
            field_739!: boolean;

            // 789 obf: bootstrap.rf.b.<init>
            constructor() {
                (BrowserRuntime.method_36 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_752 = undefined;
                this.field_753 = undefined;
                this.field_754 = undefined;
                this.viewTransforms = undefined;
            }

            // 789 obf: bootstrap.rf.b._bbn
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_751: { method_516: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_751.method_516(this.viewTransforms, this.field_752, this.field_753, this.field_754);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_7468 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_647 = (
            arg0: {
                append: (arg0: {
                    field_751: {
                        method_451: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        method_516: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_515: () => unknown;
                        method_645: (arg0: unknown, arg1: number) => unknown;
                        method_646: (arg0: unknown) => unknown;
                        method_142: (arg0: number) => unknown;
                        method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_752: unknown;
                    field_753: unknown;
                    field_754: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_546, method_7468);
            (
                var1 as {
                    field_751:
                        | (Effect & {
                              // 789 obf: bootstrap._dok
                              method_451: () => void;

                              // 789 obf: bootstrap._nsm
                              getShader: (arg0: boolean) => unknown;

                              // 789 obf: bootstrap._dpj
                              method_516: (
                                  arg0: {
                                      method_643: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_488: (arg0: unknown) => unknown;
                                              method_490: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_644: (arg0: {
                                          method_488: (arg0: number) => unknown;
                                          method_490: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 789 obf: bootstrap._cyj
                              clearInner: () => void;

                              // 789 obf: bootstrap._cyk
                              method_515: () => void;

                              // 789 obf: bootstrap._tje
                              method_645: (
                                  arg0: {
                                      // 789 obf: bootstrap._jxf
                                      method_167: () => void;

                                      // 789 obf: bootstrap._jxe
                                      method_166: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 789 obf: bootstrap._tjd
                              method_646: (arg0: unknown) => void;

                              // 789 obf: bootstrap._rm
                              method_142: (arg0: number) => void;

                              // 789 obf: bootstrap._ir
                              method_647: (
                                  arg0: {
                                      append: (arg0: {
                                          field_751: unknown;
                                          priority: number;
                                          field_752: unknown;
                                          field_753: unknown;
                                          field_754: unknown;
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
            ).field_751 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_546;
            (var1 as { field_752: unknown }).field_752 = arg2;
            (var1 as { field_753: unknown }).field_753 = arg3;
            (var1 as { field_754: unknown }).field_754 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_751: {
                        method_451: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        method_516: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_515: () => unknown;
                        method_645: (arg0: unknown, arg1: unknown) => unknown;
                        method_646: (arg0: unknown) => unknown;
                        method_142: (arg0: unknown) => unknown;
                        method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_752: unknown;
                    field_753: unknown;
                    field_754: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
