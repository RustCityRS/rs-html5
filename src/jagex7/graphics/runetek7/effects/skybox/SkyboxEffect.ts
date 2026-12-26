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

// 831 obf: bootstrap.btp.a
// 831 obf: bootstrap.btp
export class SkyboxEffect extends Effect {
    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._oge
    readonly method_394: (arg0: boolean) => unknown;

    // 831 obf: bootstrap._dqv
    readonly method_481: (
        arg0: {
            method_144: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_410: (arg0: unknown) => unknown; method_412: (arg0: unknown) => unknown }) => void;
            };
            method_566: (arg0: { method_410: (arg0: number) => unknown; method_412: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._uii
    readonly method_567: (
        arg0: {
            // 831 obf: bootstrap._khr
            method_418: () => void;

            // 831 obf: bootstrap._khq
            method_417: () => void;
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap._uih
    readonly method_568: (arg0: unknown) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._it
    readonly method_569: (
        arg0: {
            append: (arg0: {
                field_1118: unknown;
                priority: number;
                field_1119: unknown;
                field_1120: unknown;
                field_1121: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 831 obf: bootstrap.btp.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            method_564: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_565: () => void;
            method_484: () => void;
        };
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('778 ');
        }
        let method_7590: () => number;

        let var3: typeof arg0.field_936;
        let var4 = 0;
        const var5 = {
            field_1122: undefined,
            field_1123: undefined,
            field_1099: -1,
            field_1101: -1
        };
        let var6: unknown = undefined;

        super({ field_934: EffectId.field_651 });
        var3 = arg0.field_936;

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
        this.method_348 = (): void => {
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

        const method_7589 = (arg0: Frustum, arg1: unknown): void => {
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
            arg0.method_570(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_571(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.method_572(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_573(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.method_574(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_575(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.method_576(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.method_577(var16);
            (vec3.method_184 as ((arg0: typeof var16, arg1_2: typeof arg1) => number[]) & typeof vec3.method_184)(var16, arg1);
            (vec3.scale as ((arg0: typeof var16, arg1: number, arg2: typeof var16) => number[]) & typeof vec3.scale)(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.method_394 = (arg0: boolean) => {
            var15.method_154();
            if (arg0) {
                var15.enable(EffectType.field_658);
            }
            return ShaderManager.method_394(ShaderType.field_651.id, var15);
        };

        this.method_481 = function method_4314(arg0, arg1: Frustum, arg2: unknown, arg3: unknown) {
            const var1_2 = arg0.method_144(EffectId.field_658);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_7590();
            let var4: {} | null | undefined = var5.field_1122;
            let var5_2: {} | null | undefined = var5.field_1123;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_7589(arg1, arg2);
            const var6_2 = this.method_394(var2);
            ShaderManager.method_431(
                var6_2 as {
                    method_413: () => number;
                    method_399: () => unknown;
                    method_409: () => void;
                    method_402: () => void;
                    getID: () => number;
                    method_398: () => unknown;
                    method_407: () => void;
                },
                true
            );
            var3.method_564();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_708.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_769.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_1044,
                    (var4 as { method_442: () => unknown }).method_442(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_766.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_769.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_770.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_1045,
                    (var5_2 as { method_442: () => unknown }).method_442(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_767.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_770.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_410: (arg0: unknown) => unknown; method_412: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_566(var6_2 as { method_410: (arg0: number) => unknown; method_412: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_768.id),
                method_7590()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_412: (arg0: number) => number }).method_412(ShaderElement.field_827.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_412: (arg0: number) => number }).method_412(ShaderElement.field_828.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { method_412: (arg0: number) => number }).method_412(ShaderElement.field_829.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.method_565();
            var3.method_484();
        };

        this.clearInner = (): void => {};

        this.method_363 = (): void => {};

        method_7590 = (): number => {
            if (var5.field_1099 < 0) {
                return 0;
            }
            return (var4 - var5.field_1099) / (var5.field_1101 - var5.field_1099);
        };

        this.method_567 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_1122 !== undefined) {
                    (var5.field_1122 as { method_418: () => void }).method_418();
                }
                (var5.field_1122 as
                    | {
                          // 831 obf: bootstrap._khr
                          method_418: () => void;

                          // 831 obf: bootstrap._khq
                          method_417: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_1122 !== undefined) {
                    (var5.field_1122 as { method_417: () => void }).method_417();
                }
                if (var5.field_1123 !== undefined) {
                    (var5.field_1123 as { method_418: () => void }).method_418();
                }
                var5.field_1123 = undefined;
                var5.field_1099 = var5.field_1101 = -1;
            } else {
                if (var5.field_1123 !== undefined) {
                    if (var5.field_1122 !== undefined) {
                        (var5.field_1122 as { method_418: () => void }).method_418();
                    }
                    var5.field_1122 = var5.field_1123;
                }
                (var5.field_1123 as
                    | {
                          // 831 obf: bootstrap._khr
                          method_418: () => void;

                          // 831 obf: bootstrap._khq
                          method_417: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_1123 !== undefined) {
                    (var5.field_1123 as { method_417: () => void }).method_417();
                }
                var5.field_1099 = var4;
                var5.field_1101 = var4 + arg1;
            }
        };

        this.method_568 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.method_434 = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_1101 > 0 && var4 >= var5.field_1101) {
                var5.field_1101 = var5.field_1099 = -1;
                if (var5.field_1122 !== undefined) {
                    (var5.field_1122 as { method_418: () => void }).method_418();
                }
                var5.field_1122 = var5.field_1123;
                var5.field_1123 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 831 obf: bootstrap.btp.b._uik
            field_1119: undefined;
            // 831 obf: bootstrap.btp.b._uil
            field_1120: undefined;
            // 831 obf: bootstrap.btp.b._uim
            field_1121: undefined;
            // 831 obf: bootstrap.btp.b._gcn
            viewTransforms: undefined;
            // 831 obf: bootstrap.bor._brf
            shaderTypeID: unknown;
            // 831 obf: bootstrap.bor._dxl
            field_1023: unknown;
            // 831 obf: bootstrap.bor._bsk
            drawEyeDepth!: number;
            // 831 obf: bootstrap.bor._gcr
            field_1105!: boolean;
            // 831 obf: bootstrap.bor._pah
            field_1106!: number;
            // 831 obf: bootstrap.bor._gct
            field_1107!: boolean;

            // 831 obf: bootstrap.btp.b.<init>
            constructor() {
                (BrowserRuntime.method_36 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_1119 = undefined;
                this.field_1120 = undefined;
                this.field_1121 = undefined;
                this.viewTransforms = undefined;
            }

            // 831 obf: bootstrap.btp.b._bcq
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_1118: { method_481: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_1118.method_481(this.viewTransforms, this.field_1119, this.field_1120, this.field_1121);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_7591 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.method_569 = (
            arg0: {
                append: (arg0: {
                    field_1118: {
                        method_348: () => unknown;
                        method_394: (arg0: boolean) => unknown;
                        method_481: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_363: () => unknown;
                        method_567: (arg0: unknown, arg1: number) => unknown;
                        method_568: (arg0: unknown) => unknown;
                        method_434: (arg0: number) => unknown;
                        method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_1119: unknown;
                    field_1120: unknown;
                    field_1121: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.field_651, method_7591);
            (
                var1 as {
                    field_1118:
                        | (Effect & {
                              // 831 obf: bootstrap._dpy
                              method_348: () => void;

                              // 831 obf: bootstrap._oge
                              method_394: (arg0: boolean) => unknown;

                              // 831 obf: bootstrap._dqv
                              method_481: (
                                  arg0: {
                                      method_144: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_410: (arg0: unknown) => unknown;
                                              method_412: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_566: (arg0: {
                                          method_410: (arg0: number) => unknown;
                                          method_412: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;

                              // 831 obf: bootstrap._czc
                              clearInner: () => void;

                              // 831 obf: bootstrap._cze
                              method_363: () => void;

                              // 831 obf: bootstrap._uii
                              method_567: (
                                  arg0: {
                                      // 831 obf: bootstrap._khr
                                      method_418: () => void;

                                      // 831 obf: bootstrap._khq
                                      method_417: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 831 obf: bootstrap._uih
                              method_568: (arg0: unknown) => void;

                              // 831 obf: bootstrap._sg
                              method_434: (arg0: number) => void;

                              // 831 obf: bootstrap._it
                              method_569: (
                                  arg0: {
                                      append: (arg0: {
                                          field_1118: unknown;
                                          priority: number;
                                          field_1119: unknown;
                                          field_1120: unknown;
                                          field_1121: unknown;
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
            ).field_1118 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.field_651;
            (var1 as { field_1119: unknown }).field_1119 = arg2;
            (var1 as { field_1120: unknown }).field_1120 = arg3;
            (var1 as { field_1121: unknown }).field_1121 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_1118: {
                        method_348: () => unknown;
                        method_394: (arg0: unknown) => unknown;
                        method_481: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_363: () => unknown;
                        method_567: (arg0: unknown, arg1: unknown) => unknown;
                        method_568: (arg0: unknown) => unknown;
                        method_434: (arg0: unknown) => unknown;
                        method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_1119: unknown;
                    field_1120: unknown;
                    field_1121: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
