import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { mat4_ } from '../../../../glMatrix/mat4';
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

// 822 obf: e.dhr.a
// 822 obf: e.dhr
export class SkyboxEffect extends Effect {
    // 822 obf: e._efk
    override readonly enableInner: () => void;

    // 822 obf: e._ejp
    readonly getShader: (arg0: boolean) => unknown;

    // 822 obf: e._cju
    readonly perform: (
        arg0: {
            getEffect: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_5500: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown }) => void;
            };
            method_5638: (arg0: { method_5500: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number }) => void;
        },
        arg1: {
            // 822 obf: e._eut
            getNearBottomRightCorner: (arg0: Float32Array) => void;

            // 822 obf: e._eva
            getFarBottomRightCorner: (arg0: Float32Array) => void;

            // 822 obf: e._euv
            getNearBottomLeftCorner: (arg0: Float32Array) => void;

            // 822 obf: e._evb
            getFarBottomLeftCorner: (arg0: Float32Array) => void;

            // 822 obf: e._eus
            getNearTopLeftCorner: (arg0: Float32Array) => void;

            // 822 obf: e._euz
            getFarTopLeftCorner: (arg0: Float32Array) => void;

            // 822 obf: e._eur
            getNearTopRightCorner: (arg0: Float32Array) => void;

            // 822 obf: e._eux
            getFarTopRightCorner: (arg0: Float32Array) => void;
        },
        arg2: Float32Array | number[],
        arg3: unknown
    ) => undefined;

    // 822 obf: e._internal_cjr
    override readonly clearInner: () => void;

    // 822 obf: e._cjs
    readonly method_5537: () => void;

    // 822 obf: e._lqh
    readonly method_5639: (
        arg0: {
            // 822 obf: e._qcs
            decRefCount: () => void;

            // 822 obf: e._qcr
            incRefCount: () => void;
        },
        arg1: number
    ) => void;

    // 822 obf: e._lqf
    readonly method_5640: (arg0: unknown) => void;

    // 822 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 822 obf: e._cdp
    readonly gatherDrawCommands: (
        arg0: {
            append: (arg0: {
                field_7531: unknown;
                priority: number;
                field_7532: unknown;
                field_7533: unknown;
                field_7534: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 822 obf: e.dhr.<init>
    constructor(arg0: {
        // 822 obf: e._bi
        field_7407: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            disableDepthMask: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            enableDepthMask: () => void;
            method_5529: () => void;
        };
    }) {
        if (arg0.field_7407 === undefined) {
            throw new Error('1914 ');
        }
        let method_8084: () => number;

        let var3: typeof arg0.field_7407;
        let var4 = 0;
        const var5 = {
            field_7535: undefined,
            field_7536: undefined,
            field_7524: -1,
            field_7526: -1
        };
        let var6: unknown = undefined;

        super({ field_7429: EffectId.SKYBOX });
        var3 = arg0.field_7407;

        let var7: ArrayBuffer;
        let var8: Float32Array;
        let var9: WebGLBuffer | null;
        let var10: WebGLBuffer | null;
        let var11: WebGLBuffer | null;
        let var12 = mat4_.create();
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

        const method_8083 = (
            arg0: {
                // 822 obf: e._eut
                getNearBottomRightCorner: (arg0: Float32Array) => void;

                // 822 obf: e._eva
                getFarBottomRightCorner: (arg0: Float32Array) => void;

                // 822 obf: e._euv
                getNearBottomLeftCorner: (arg0: Float32Array) => void;

                // 822 obf: e._evb
                getFarBottomLeftCorner: (arg0: Float32Array) => void;

                // 822 obf: e._eus
                getNearTopLeftCorner: (arg0: Float32Array) => void;

                // 822 obf: e._euz
                getFarTopLeftCorner: (arg0: Float32Array) => void;

                // 822 obf: e._eur
                getNearTopRightCorner: (arg0: Float32Array) => void;

                // 822 obf: e._eux
                getFarTopRightCorner: (arg0: Float32Array) => void;
            },
            arg1: Float32Array | number[]
        ): void => {
            const var1 = var3.viewportWidth;
            const var2 = var3.viewportHeight;
            if (var1 !== var13 || var2 !== var14) {
                var13 = var1;
                var14 = var2;
                var12 = mat4_.ortho(0, var1, 0, var2, 0.1, 1e4, var12);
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

        this.perform = function perform(arg0, arg1, arg2: Float32Array | number[], arg3: unknown) {
            const var1_2 = arg0.getEffect(EffectId.LIGHT_SCATTERING);
            const var2 = var1_2.isEnabled();
            const var3_2 = method_8084();
            let var4: {} | null | undefined = var5.field_7535;
            let var5_2: {} | null | undefined = var5.field_7536;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_8083(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.bindShader(
                var6_2 as {
                    method_5501: () => number;
                    method_5489: () => unknown;
                    method_5499: () => void;
                    method_5492: () => void;
                    getID: () => number;
                    getEffectList: () => unknown;
                    method_5497: () => void;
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
                (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.uProjectionMatrix.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.field_7275.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_7439,
                    (var4 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.field_7272.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.field_7275.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement._internal_eat.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_7440,
                    (var5_2 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.field_7273.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement._internal_eat.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_5500: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_5638(var6_2 as { method_5500: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_5500: (arg0: number) => WebGLUniformLocation | null }).method_5500(ShaderElement.field_7274.id),
                method_8084()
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
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_7325.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_7326.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.enableDepthMask();
            var3.method_5529();
        };

        this.clearInner = (): void => {};

        this.method_5537 = (): void => {};

        method_8084 = (): number => {
            if (var5.field_7524 < 0) {
                return 0;
            }
            return (var4 - var5.field_7524) / (var5.field_7526 - var5.field_7524);
        };

        this.method_5639 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_7535 !== undefined) {
                    (var5.field_7535 as { decRefCount: () => void }).decRefCount();
                }
                (var5.field_7535 as
                    | {
                          // 822 obf: e._qcs
                          decRefCount: () => void;

                          // 822 obf: e._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_7535 !== undefined) {
                    (var5.field_7535 as { incRefCount: () => void }).incRefCount();
                }
                if (var5.field_7536 !== undefined) {
                    (var5.field_7536 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_7536 = undefined;
                var5.field_7524 = var5.field_7526 = -1;
            } else {
                if (var5.field_7536 !== undefined) {
                    if (var5.field_7535 !== undefined) {
                        (var5.field_7535 as { decRefCount: () => void }).decRefCount();
                    }
                    var5.field_7535 = var5.field_7536;
                }
                (var5.field_7536 as
                    | {
                          // 822 obf: e._qcs
                          decRefCount: () => void;

                          // 822 obf: e._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_7536 !== undefined) {
                    (var5.field_7536 as { incRefCount: () => void }).incRefCount();
                }
                var5.field_7524 = var4;
                var5.field_7526 = var4 + arg1;
            }
        };

        this.method_5640 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_7526 > 0 && var4 >= var5.field_7526) {
                var5.field_7526 = var5.field_7524 = -1;
                if (var5.field_7535 !== undefined) {
                    (var5.field_7535 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_7535 = var5.field_7536;
                var5.field_7536 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 822 obf: e.dhr.b._lqi
            field_7532: undefined;
            // 822 obf: e.dhr.b._lqk
            field_7533: undefined;
            // 822 obf: e.dhr.b._lql
            field_7534: undefined;
            // 822 obf: e.dhr.b._hwu
            viewTransforms: undefined;
            // 822 obf: e.dfu._ccl
            shaderTypeID: unknown;
            // 822 obf: e.dfu._cdr
            drawEyeDepth!: number;
            // 822 obf: e.dfu._ewx
            field_7404: unknown;
            // 822 obf: e.dfu._fem
            field_7520!: boolean;
            // 822 obf: e.dfu._fen
            field_7521!: number;
            // 822 obf: e.dfu._fep
            field_7522!: boolean;

            // 822 obf: e.dhr.b.<init>
            constructor() {
                (BrowserRuntime.method_5463 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_7532 = undefined;
                this.field_7533 = undefined;
                this.field_7534 = undefined;
                this.viewTransforms = undefined;
            }

            // 822 obf: e.dhr.b._cdf
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_7531: { perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_7531.perform(this.viewTransforms, this.field_7532, this.field_7533, this.field_7534);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_8085 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.gatherDrawCommands = (
            arg0: {
                append: (arg0: {
                    field_7531: {
                        enableInner: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_5537: () => unknown;
                        method_5639: (arg0: unknown, arg1: number) => unknown;
                        method_5640: (arg0: unknown) => unknown;
                        mainLogic: (arg0: number) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_7532: unknown;
                    field_7533: unknown;
                    field_7534: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.SKYBOX, method_8085);
            (
                var1 as {
                    field_7531:
                        | (Effect & {
                              // 822 obf: e._efk
                              enableInner: () => void;

                              // 822 obf: e._ejp
                              getShader: (arg0: boolean) => unknown;

                              // 822 obf: e._cju
                              perform: (
                                  arg0: {
                                      getEffect: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_5500: (arg0: unknown) => unknown;
                                              getAttributeLocation: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_5638: (arg0: {
                                          method_5500: (arg0: number) => unknown;
                                          getAttributeLocation: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: {
                                      // 822 obf: e._eut
                                      getNearBottomRightCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._eva
                                      getFarBottomRightCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._euv
                                      getNearBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._evb
                                      getFarBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._eus
                                      getNearTopLeftCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._euz
                                      getFarTopLeftCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._eur
                                      getNearTopRightCorner: (arg0: Float32Array) => void;

                                      // 822 obf: e._eux
                                      getFarTopRightCorner: (arg0: Float32Array) => void;
                                  },
                                  arg2: Float32Array | number[],
                                  arg3: unknown
                              ) => undefined;

                              // 822 obf: e._internal_cjr
                              clearInner: () => void;

                              // 822 obf: e._cjs
                              method_5537: () => void;

                              // 822 obf: e._lqh
                              method_5639: (
                                  arg0: {
                                      // 822 obf: e._qcs
                                      decRefCount: () => void;

                                      // 822 obf: e._qcr
                                      incRefCount: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 822 obf: e._lqf
                              method_5640: (arg0: unknown) => void;

                              // 822 obf: e._bfc
                              mainLogic: (arg0: number) => void;

                              // 822 obf: e._cdp
                              gatherDrawCommands: (
                                  arg0: {
                                      append: (arg0: {
                                          field_7531: unknown;
                                          priority: number;
                                          field_7532: unknown;
                                          field_7533: unknown;
                                          field_7534: unknown;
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
            ).field_7531 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.SKYBOX;
            (var1 as { field_7532: unknown }).field_7532 = arg2;
            (var1 as { field_7533: unknown }).field_7533 = arg3;
            (var1 as { field_7534: unknown }).field_7534 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_7531: {
                        enableInner: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_5537: () => unknown;
                        method_5639: (arg0: unknown, arg1: unknown) => unknown;
                        method_5640: (arg0: unknown) => unknown;
                        mainLogic: (arg0: unknown) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_7532: unknown;
                    field_7533: unknown;
                    field_7534: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
