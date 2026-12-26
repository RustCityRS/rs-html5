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

// 783 obf: bootstrap.bmd.a
// 783 obf: bootstrap.bmd
export class SkyboxEffect extends Effect {
    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._nlb
    readonly method_682: (arg0: boolean) => unknown;

    // 783 obf: bootstrap._dod
    readonly method_393: (
        arg0: {
            method_642: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_658: (arg0: unknown) => unknown; method_660: (arg0: unknown) => unknown }) => void;
            };
            method_1006: (arg0: { method_658: (arg0: number) => unknown; method_660: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._syw
    readonly method_1007: (
        arg0: {
            // 783 obf: bootstrap._jus
            method_66: () => void;

            // 783 obf: bootstrap._juq
            method_65: () => void;
        },
        arg1: number
    ) => void;

    // 783 obf: bootstrap._syv
    readonly method_1008: (arg0: unknown) => void;

    // 783 obf: bootstrap._rq
    readonly method_698: (arg0: number) => void;

    // 783 obf: bootstrap._il
    readonly method_1009: (
        arg0: {
            append: (arg0: {
                field_1200: unknown;
                priority: number;
                field_1201: unknown;
                field_1202: unknown;
                field_1203: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 783 obf: bootstrap.bmd.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_1004: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_1005: () => void;
            method_713: () => void;
        };
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1658 ');
        }
        let method_7472: () => number;

        let var3: typeof arg0.field_159;
        let var4 = 0;
        const var5 = {
            field_1204: undefined,
            field_1205: undefined,
            field_963: -1,
            field_962: -1
        };
        let var6: unknown = undefined;

        super({ field_916: EffectId.field_375 });
        var3 = arg0.field_159;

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
        this.method_699 = (): void => {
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

        const method_7471 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_1010(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_1011(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_1012(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_1013(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_1014(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_1015(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_1016(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_1017(var16);
            (vec3.method_597 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_597)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.method_682 = (arg0: boolean) => {
            var15.method_388();
            if (arg0) {
                var15.enable(EffectType.field_382);
            }
            return ShaderManager.method_682(ShaderType.field_375.id, var15);
        };

        this.method_393 = function method_4253(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_642(EffectId.field_382);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7472();
            let var4: {} | null | undefined = var5.field_1204;
            let var5_2: {} | null | undefined = var5.field_1205;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7471(arg1, arg2);
            const var6_2 = this.method_682(var2);
            ShaderManager.method_695(
                var6_2 as {
                    method_661: () => number;
                    method_647: () => unknown;
                    method_657: () => void;
                    method_650: () => void;
                    getID: () => number;
                    method_646: () => unknown;
                    method_655: () => void;
                },
                true
            );
            var3.method_1004();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_229.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_290.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_157,
                    (var4 as { method_180: () => unknown }).method_180(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_287.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_290.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_291.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_158,
                    (var5_2 as { method_180: () => unknown }).method_180(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_288.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_291.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_658: (arg0: unknown) => unknown; method_660: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_1006(var6_2 as { method_658: (arg0: number) => unknown; method_660: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_289.id),
                method_7472()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_660: (arg0: number) => number }).method_660(ShaderElement.field_348.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_660: (arg0: number) => number }).method_660(ShaderElement.field_349.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_660: (arg0: number) => number }).method_660(ShaderElement.field_350.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_1005();
            var3.method_713();
        };

        this.clearInner = (): void => {};

        this.method_722 = (): void => {};

        method_7472 = (): number => {
            if (var5.field_963 < 0) {
                return 0;
            }
            return (var4 - var5.field_963) / (var5.field_962 - var5.field_963);
        };

        this.method_1007 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_1204 !== undefined) {
                    (var5.field_1204 as { method_66: () => void }).method_66();
                }
                (var5.field_1204 as
                    | {
                          // 783 obf: bootstrap._jus
                          method_66: () => void;

                          // 783 obf: bootstrap._juq
                          method_65: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_1204 !== undefined) {
                    (var5.field_1204 as { method_65: () => void }).method_65();
                }
                if (var5.field_1205 !== undefined) {
                    (var5.field_1205 as { method_66: () => void }).method_66();
                }
                var5.field_1205 = undefined;
                var5.field_963 = var5.field_962 = -1;
            } else {
                if (var5.field_1205 !== undefined) {
                    if (var5.field_1204 !== undefined) {
                        (var5.field_1204 as { method_66: () => void }).method_66();
                    }
                    var5.field_1204 = var5.field_1205;
                }
                (var5.field_1205 as
                    | {
                          // 783 obf: bootstrap._jus
                          method_66: () => void;

                          // 783 obf: bootstrap._juq
                          method_65: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_1205 !== undefined) {
                    (var5.field_1205 as { method_65: () => void }).method_65();
                }
                var5.field_963 = var4;
                var5.field_962 = var4 + arg1;
            }
        };

        this.method_1008 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_698 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_962 > 0 && var4 >= var5.field_962) {
                var5.field_962 = var5.field_963 = -1;
                if (var5.field_1204 !== undefined) {
                    (var5.field_1204 as { method_66: () => void }).method_66();
                }
                var5.field_1204 = var5.field_1205;
                var5.field_1205 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 783 obf: bootstrap.bmd.b._syx
            field_1201: undefined;
            // 783 obf: bootstrap.bmd.b._syy
            field_1202: undefined;
            // 783 obf: bootstrap.bmd.b._syz
            field_1203: undefined;
            // 783 obf: bootstrap.bmd.b._fvx
            viewTransforms: undefined;
            // 783 obf: bootstrap.bzt._bpz
            shaderTypeID: unknown;
            // 783 obf: bootstrap.bzt._duc
            field_912: unknown;
            // 783 obf: bootstrap.bzt._brb
            drawEyeDepth!: number;
            // 783 obf: bootstrap.bzt._fwb
            field_1197!: boolean;
            // 783 obf: bootstrap.bzt._oex
            field_1198!: number;
            // 783 obf: bootstrap.bzt._fwc
            field_1199!: boolean;

            // 783 obf: bootstrap.bmd.b.<init>
            constructor() {
                (BrowserRuntime.method_16 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_1201 = undefined;
                this.field_1202 = undefined;
                this.field_1203 = undefined;
                this.viewTransforms = undefined;
            }

            // 783 obf: bootstrap.bmd.b._bbq
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_1200: { method_393: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_1200.method_393(this.viewTransforms, this.field_1201, this.field_1202, this.field_1203);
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

        const method_7473 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_1009 = (
            arg0: {
                append: (arg0: {
                    field_1200: {
                        method_699: () => unknown;
                        method_682: (arg0: boolean) => unknown;
                        method_393: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_722: () => unknown;
                        method_1007: (arg0: unknown, arg1: number) => unknown;
                        method_1008: (arg0: unknown) => unknown;
                        method_698: (arg0: number) => unknown;
                        method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_1201: unknown;
                    field_1202: unknown;
                    field_1203: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_375, method_7473);
            (
                var1 as {
                    field_1200:
                        | (Effect & {
                              // 783 obf: bootstrap._dnh
                              method_699: () => void;

                              // 783 obf: bootstrap._nlb
                              method_682: (arg0: boolean) => unknown;

                              // 783 obf: bootstrap._dod
                              method_393: (
                                  arg0: {
                                      method_642: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_658: (arg0: unknown) => unknown;
                                              method_660: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_1006: (arg0: {
                                          method_658: (arg0: number) => unknown;
                                          method_660: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 783 obf: bootstrap._cxk
                              clearInner: () => void;

                              // 783 obf: bootstrap._cxl
                              method_722: () => void;

                              // 783 obf: bootstrap._syw
                              method_1007: (
                                  arg0: {
                                      // 783 obf: bootstrap._jus
                                      method_66: () => void;

                                      // 783 obf: bootstrap._juq
                                      method_65: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 783 obf: bootstrap._syv
                              method_1008: (arg0: unknown) => void;

                              // 783 obf: bootstrap._rq
                              method_698: (arg0: number) => void;

                              // 783 obf: bootstrap._il
                              method_1009: (
                                  arg0: {
                                      append: (arg0: {
                                          field_1200: unknown;
                                          priority: number;
                                          field_1201: unknown;
                                          field_1202: unknown;
                                          field_1203: unknown;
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
            ).field_1200 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_375;
            (var1 as { field_1201: unknown }).field_1201 = arg2;
            (var1 as { field_1202: unknown }).field_1202 = arg3;
            (var1 as { field_1203: unknown }).field_1203 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_1200: {
                        method_699: () => unknown;
                        method_682: (arg0: unknown) => unknown;
                        method_393: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_722: () => unknown;
                        method_1007: (arg0: unknown, arg1: unknown) => unknown;
                        method_1008: (arg0: unknown) => unknown;
                        method_698: (arg0: unknown) => unknown;
                        method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_1201: unknown;
                    field_1202: unknown;
                    field_1203: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
