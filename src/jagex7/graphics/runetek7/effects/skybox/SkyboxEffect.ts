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

// 858 obf: bootstrap.beh.a
// 858 obf: bootstrap.beh
export class SkyboxEffect extends Effect {
    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._ofh
    readonly getShader: (arg0: boolean) => unknown;

    // 858 obf: bootstrap._dou
    readonly perform: (
        arg0: {
            getEffect: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_175: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown }) => void;
            };
            method_432: (arg0: { method_175: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number }) => void;
        },
        arg1: Frustum,
        arg2: Float32Array | Float64Array | number[],
        arg3: unknown
    ) => undefined;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._ugu
    readonly method_433: (
        arg0: {
            // 858 obf: bootstrap._kfv
            decRefCount: () => void;

            // 858 obf: bootstrap._kfu
            incRefCount: () => void;
        },
        arg1: number
    ) => void;

    // 858 obf: bootstrap._ugt
    readonly method_434: (arg0: unknown) => void;

    // 858 obf: bootstrap._rv
    readonly mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._ij
    readonly gatherDrawCommands: (
        arg0: {
            append: (arg0: {
                field_487: unknown;
                priority: number;
                field_488: unknown;
                field_489: unknown;
                field_490: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 858 obf: bootstrap.beh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            disableDepthMask: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            enableDepthMask: () => void;
            method_194: () => void;
        };
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('1659 ');
        }
        let method_6343: () => number;

        let var3: typeof arg0.field_33;
        let var4 = 0;
        const var5 = {
            field_491: undefined,
            field_492: undefined,
            field_358: -1,
            field_74: -1
        };
        let var6: unknown = undefined;

        super({ field_339: EffectId.SKYBOX });
        var3 = arg0.field_33;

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
        this.enableInner = (): void => {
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

        const method_6342 = (arg0: Frustum, arg1: Float32Array | Float64Array | number[]): void => {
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
            arg0.getNearBottomRightCorner(var16);
            vec3.subtract(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.getFarBottomRightCorner(var16);
            vec3.subtract(var16, arg1);
            vec3.scale(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = 0;
            arg0.getNearBottomLeftCorner(var16);
            vec3.subtract(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.getFarBottomLeftCorner(var16);
            vec3.subtract(var16, arg1);
            vec3.scale(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = var1;
            var8[var4++] = var2;
            arg0.getNearTopLeftCorner(var16);
            vec3.subtract(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.getFarTopLeftCorner(var16);
            vec3.subtract(var16, arg1);
            vec3.scale(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var8[var4++] = 0;
            var8[var4++] = var2;
            arg0.getNearTopRightCorner(var16);
            vec3.subtract(var16, arg1);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = -var16[2];
            arg0.getFarTopRightCorner(var16);
            vec3.subtract(var16, arg1);
            vec3.scale(var16, var3_2, var16);
            var8[var4++] = var16[0];
            var8[var4++] = var16[1];
            var8[var4++] = var16[2];
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            var3.gl.bufferData(var3.gl.ARRAY_BUFFER, var7, var3.gl.DYNAMIC_DRAW);
        };

        this.getShader = (arg0: boolean) => {
            var15.reset();
            if (arg0) {
                var15.enable(EffectType.LIGHT_SCATTERING);
            }
            return ShaderManager.getShader(ShaderType.SKYBOX.id, var15);
        };

        this.perform = function perform(arg0, arg1: Frustum, arg2: Float32Array | Float64Array | number[], arg3: unknown) {
            const var1_2 = arg0.getEffect(EffectId.LIGHT_SCATTERING);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_6343();
            let var4: {} | null | undefined = var5.field_491;
            let var5_2: {} | null | undefined = var5.field_492;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_6342(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.bindShader(
                var6_2 as {
                    method_176: () => number;
                    method_164: () => unknown;
                    method_174: () => void;
                    method_167: () => void;
                    getID: () => number;
                    getEffectList: () => unknown;
                    method_172: () => void;
                },
                true
            );
            var3.disableDepthMask();
            var3.setBlendState(var3_2 > 0 && (var4 === undefined || var5_2 === undefined));
            var3.gl.bindBuffer(var3.gl.ARRAY_BUFFER, var9);
            if (arg3) {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var11);
            } else {
                var3.gl.bindBuffer(var3.gl.ELEMENT_ARRAY_BUFFER, var10);
            }
            var3.gl.uniformMatrix4fv(
                (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.uProjectionMatrix.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_137.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_327,
                    (var4 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_134.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_137.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_138.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_328,
                    (var5_2 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_135.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_138.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_175: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_432(var6_2 as { method_175: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_136.id),
                method_6343()
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.aVertexPosition.id),
                2,
                var3.gl.FLOAT,
                false,
                32,
                0
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_188.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_189.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.enableDepthMask();
            var3.method_194();
        };

        this.clearInner = (): void => {};

        this.method_204 = (): void => {};

        method_6343 = (): number => {
            if (var5.field_358 < 0) {
                return 0;
            }
            return (var4 - var5.field_358) / (var5.field_74 - var5.field_358);
        };

        this.method_433 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_491 !== undefined) {
                    (var5.field_491 as { decRefCount: () => void }).decRefCount();
                }
                (var5.field_491 as
                    | {
                          // 858 obf: bootstrap._kfv
                          decRefCount: () => void;

                          // 858 obf: bootstrap._kfu
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_491 !== undefined) {
                    (var5.field_491 as { incRefCount: () => void }).incRefCount();
                }
                if (var5.field_492 !== undefined) {
                    (var5.field_492 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_492 = undefined;
                var5.field_358 = var5.field_74 = -1;
            } else {
                if (var5.field_492 !== undefined) {
                    if (var5.field_491 !== undefined) {
                        (var5.field_491 as { decRefCount: () => void }).decRefCount();
                    }
                    var5.field_491 = var5.field_492;
                }
                (var5.field_492 as
                    | {
                          // 858 obf: bootstrap._kfv
                          decRefCount: () => void;

                          // 858 obf: bootstrap._kfu
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_492 !== undefined) {
                    (var5.field_492 as { incRefCount: () => void }).incRefCount();
                }
                var5.field_358 = var4;
                var5.field_74 = var4 + arg1;
            }
        };

        this.method_434 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_74 > 0 && var4 >= var5.field_74) {
                var5.field_74 = var5.field_358 = -1;
                if (var5.field_491 !== undefined) {
                    (var5.field_491 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_491 = var5.field_492;
                var5.field_492 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 858 obf: bootstrap.beh.b._ugw
            field_488: undefined;
            // 858 obf: bootstrap.beh.b._ugx
            field_489: undefined;
            // 858 obf: bootstrap.beh.b._ugz
            field_490: undefined;
            // 858 obf: bootstrap.beh.b._fzl
            viewTransforms: undefined;
            // 858 obf: bootstrap.mp._brb
            shaderTypeID: unknown;
            // 858 obf: bootstrap.mp._duv
            field_312: unknown;
            // 858 obf: bootstrap.mp._bsf
            drawEyeDepth!: number;
            // 858 obf: bootstrap.mp._fzp
            field_412!: boolean;
            // 858 obf: bootstrap.mp._ozu
            field_413!: number;
            // 858 obf: bootstrap.mp._fzr
            field_414!: boolean;

            // 858 obf: bootstrap.beh.b.<init>
            constructor() {
                (BrowserRuntime.method_15 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_488 = undefined;
                this.field_489 = undefined;
                this.field_490 = undefined;
                this.viewTransforms = undefined;
            }

            // 858 obf: bootstrap.beh.b._bcc
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_487: { perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_487.perform(this.viewTransforms, this.field_488, this.field_489, this.field_490);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_6344 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.gatherDrawCommands = (
            arg0: {
                append: (arg0: {
                    field_487: {
                        enableInner: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        perform: (arg0: unknown, arg1: Frustum, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_204: () => unknown;
                        method_433: (arg0: unknown, arg1: number) => unknown;
                        method_434: (arg0: unknown) => unknown;
                        mainLogic: (arg0: number) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_488: unknown;
                    field_489: unknown;
                    field_490: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.SKYBOX, method_6344);
            (
                var1 as {
                    field_487:
                        | (Effect & {
                              // 858 obf: bootstrap._doa
                              enableInner: () => void;

                              // 858 obf: bootstrap._ofh
                              getShader: (arg0: boolean) => unknown;

                              // 858 obf: bootstrap._dou
                              perform: (
                                  arg0: {
                                      getEffect: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_175: (arg0: unknown) => unknown;
                                              getAttributeLocation: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_432: (arg0: {
                                          method_175: (arg0: number) => unknown;
                                          getAttributeLocation: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: Frustum,
                                  arg2: Float32Array | Float64Array | number[],
                                  arg3: unknown
                              ) => undefined;

                              // 858 obf: bootstrap._czs
                              clearInner: () => void;

                              // 858 obf: bootstrap._czt
                              method_204: () => void;

                              // 858 obf: bootstrap._ugu
                              method_433: (
                                  arg0: {
                                      // 858 obf: bootstrap._kfv
                                      decRefCount: () => void;

                                      // 858 obf: bootstrap._kfu
                                      incRefCount: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 858 obf: bootstrap._ugt
                              method_434: (arg0: unknown) => void;

                              // 858 obf: bootstrap._rv
                              mainLogic: (arg0: number) => void;

                              // 858 obf: bootstrap._ij
                              gatherDrawCommands: (
                                  arg0: {
                                      append: (arg0: {
                                          field_487: unknown;
                                          priority: number;
                                          field_488: unknown;
                                          field_489: unknown;
                                          field_490: unknown;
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
            ).field_487 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.SKYBOX;
            (var1 as { field_488: unknown }).field_488 = arg2;
            (var1 as { field_489: unknown }).field_489 = arg3;
            (var1 as { field_490: unknown }).field_490 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_487: {
                        enableInner: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_204: () => unknown;
                        method_433: (arg0: unknown, arg1: unknown) => unknown;
                        method_434: (arg0: unknown) => unknown;
                        mainLogic: (arg0: unknown) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_488: unknown;
                    field_489: unknown;
                    field_490: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
