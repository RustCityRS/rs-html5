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

// 831 obf: d.dhr.a
// 831 obf: d.dhr
export class SkyboxEffect extends Effect {
    // 831 obf: d._efk
    override readonly enableInner: () => void;

    // 831 obf: d._ejp
    readonly getShader: (arg0: boolean) => unknown;

    // 831 obf: d._internal_cju
    readonly perform: (
        arg0: {
            getEffect: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_5477: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown }) => void;
            };
            method_5614: (arg0: { method_5477: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number }) => void;
        },
        arg1: {
            // 831 obf: d._eut
            getNearBottomRightCorner: (arg0: Float32Array) => void;

            // 831 obf: d._eva
            getFarBottomRightCorner: (arg0: Float32Array) => void;

            // 831 obf: d._euv
            getNearBottomLeftCorner: (arg0: Float32Array) => void;

            // 831 obf: d._evb
            getFarBottomLeftCorner: (arg0: Float32Array) => void;

            // 831 obf: d._eus
            getNearTopLeftCorner: (arg0: Float32Array) => void;

            // 831 obf: d._euz
            getFarTopLeftCorner: (arg0: Float32Array) => void;

            // 831 obf: d._eur
            getNearTopRightCorner: (arg0: Float32Array) => void;

            // 831 obf: d._eux
            getFarTopRightCorner: (arg0: Float32Array) => void;
        },
        arg2: Float32Array | number[],
        arg3: unknown
    ) => undefined;

    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._lqh
    readonly method_5615: (
        arg0: {
            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._qcr
            incRefCount: () => void;
        },
        arg1: number
    ) => void;

    // 831 obf: d._lqf
    readonly method_5616: (arg0: unknown) => void;

    // 831 obf: d._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: d._cdp
    readonly gatherDrawCommands: (
        arg0: {
            append: (arg0: {
                field_7578: unknown;
                priority: number;
                field_7579: unknown;
                field_7580: unknown;
                field_7581: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 831 obf: d.dhr.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            disableDepthMask: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            enableDepthMask: () => void;
            method_5506: () => void;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('1914 ');
        }
        let method_8060: () => number;

        let var3: typeof arg0.field_7452;
        let var4 = 0;
        const var5 = {
            field_7582: undefined,
            field_7583: undefined,
            field_7571: -1,
            field_7573: -1
        };
        let var6: unknown = undefined;

        super({ field_7473: EffectId.SKYBOX });
        var3 = arg0.field_7452;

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

        const method_8059 = (
            arg0: {
                // 831 obf: d._eut
                getNearBottomRightCorner: (arg0: Float32Array) => void;

                // 831 obf: d._eva
                getFarBottomRightCorner: (arg0: Float32Array) => void;

                // 831 obf: d._euv
                getNearBottomLeftCorner: (arg0: Float32Array) => void;

                // 831 obf: d._evb
                getFarBottomLeftCorner: (arg0: Float32Array) => void;

                // 831 obf: d._eus
                getNearTopLeftCorner: (arg0: Float32Array) => void;

                // 831 obf: d._euz
                getFarTopLeftCorner: (arg0: Float32Array) => void;

                // 831 obf: d._eur
                getNearTopRightCorner: (arg0: Float32Array) => void;

                // 831 obf: d._eux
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
            const var3_2 = method_8060();
            let var4: {} | null | undefined = var5.field_7582;
            let var5_2: {} | null | undefined = var5.field_7583;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_8059(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.bindShader(
                var6_2 as {
                    method_5478: () => number;
                    method_5466: () => unknown;
                    method_5476: () => void;
                    method_5469: () => void;
                    getID: () => number;
                    getEffectList: () => unknown;
                    method_5474: () => void;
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
                (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.uProjectionMatrix.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7319.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits._internal_mby,
                    (var4 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7316.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7319.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7320.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits._internal_mbz,
                    (var5_2 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7317.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7320.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_5477: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_5614(var6_2 as { method_5477: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_5477: (arg0: number) => WebGLUniformLocation | null }).method_5477(ShaderElement.field_7318.id),
                method_8060()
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
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_7370.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_7371.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.enableDepthMask();
            var3.method_5506();
        };

        this.clearInner = (): void => {};

        this.method_5514 = (): void => {};

        method_8060 = (): number => {
            if (var5.field_7571 < 0) {
                return 0;
            }
            return (var4 - var5.field_7571) / (var5.field_7573 - var5.field_7571);
        };

        this.method_5615 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_7582 !== undefined) {
                    (var5.field_7582 as { decRefCount: () => void }).decRefCount();
                }
                (var5.field_7582 as
                    | {
                          // 831 obf: d._qcs
                          decRefCount: () => void;

                          // 831 obf: d._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_7582 !== undefined) {
                    (var5.field_7582 as { incRefCount: () => void }).incRefCount();
                }
                if (var5.field_7583 !== undefined) {
                    (var5.field_7583 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_7583 = undefined;
                var5.field_7571 = var5.field_7573 = -1;
            } else {
                if (var5.field_7583 !== undefined) {
                    if (var5.field_7582 !== undefined) {
                        (var5.field_7582 as { decRefCount: () => void }).decRefCount();
                    }
                    var5.field_7582 = var5.field_7583;
                }
                (var5.field_7583 as
                    | {
                          // 831 obf: d._qcs
                          decRefCount: () => void;

                          // 831 obf: d._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_7583 !== undefined) {
                    (var5.field_7583 as { incRefCount: () => void }).incRefCount();
                }
                var5.field_7571 = var4;
                var5.field_7573 = var4 + arg1;
            }
        };

        this.method_5616 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_7573 > 0 && var4 >= var5.field_7573) {
                var5.field_7573 = var5.field_7571 = -1;
                if (var5.field_7582 !== undefined) {
                    (var5.field_7582 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_7582 = var5.field_7583;
                var5.field_7583 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 831 obf: d.dhr.b._lqi
            field_7579: undefined;
            // 831 obf: d.dhr.b._lqk
            field_7580: undefined;
            // 831 obf: d.dhr.b._lql
            field_7581: undefined;
            // 831 obf: d.dhr.b._hwu
            viewTransforms: undefined;
            // 831 obf: d.dfu._ccl
            shaderTypeID: unknown;
            // 831 obf: d.dfu._cdr
            drawEyeDepth!: number;
            // 831 obf: d.dfu._ewx
            field_7449: unknown;
            // 831 obf: d.dfu._fem
            field_7567!: boolean;
            // 831 obf: d.dfu._fen
            field_7568!: number;
            // 831 obf: d.dfu._fep
            field_7569!: boolean;

            // 831 obf: d.dhr.b.<init>
            constructor() {
                (BrowserRuntime.method_5442 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this.field_7579 = undefined;
                this.field_7580 = undefined;
                this.field_7581 = undefined;
                this.viewTransforms = undefined;
            }

            // 831 obf: d.dhr.b._cdf
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_7578: { perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_7578.perform(this.viewTransforms, this.field_7579, this.field_7580, this.field_7581);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_8061 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.gatherDrawCommands = (
            arg0: {
                append: (arg0: {
                    field_7578: {
                        enableInner: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_5514: () => unknown;
                        method_5615: (arg0: unknown, arg1: number) => unknown;
                        method_5616: (arg0: unknown) => unknown;
                        mainLogic: (arg0: number) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_7579: unknown;
                    field_7580: unknown;
                    field_7581: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.SKYBOX, method_8061);
            (
                var1 as {
                    field_7578:
                        | (Effect & {
                              // 831 obf: d._efk
                              enableInner: () => void;

                              // 831 obf: d._ejp
                              getShader: (arg0: boolean) => unknown;

                              // 831 obf: d._internal_cju
                              perform: (
                                  arg0: {
                                      getEffect: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_5477: (arg0: unknown) => unknown;
                                              getAttributeLocation: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_5614: (arg0: {
                                          method_5477: (arg0: number) => unknown;
                                          getAttributeLocation: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: {
                                      // 831 obf: d._eut
                                      getNearBottomRightCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._eva
                                      getFarBottomRightCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._euv
                                      getNearBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._evb
                                      getFarBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._eus
                                      getNearTopLeftCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._euz
                                      getFarTopLeftCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._eur
                                      getNearTopRightCorner: (arg0: Float32Array) => void;

                                      // 831 obf: d._eux
                                      getFarTopRightCorner: (arg0: Float32Array) => void;
                                  },
                                  arg2: Float32Array | number[],
                                  arg3: unknown
                              ) => undefined;

                              // 831 obf: d._cjr
                              clearInner: () => void;

                              // 831 obf: d._cjs
                              method_5514: () => void;

                              // 831 obf: d._lqh
                              method_5615: (
                                  arg0: {
                                      // 831 obf: d._qcs
                                      decRefCount: () => void;

                                      // 831 obf: d._qcr
                                      incRefCount: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 831 obf: d._lqf
                              method_5616: (arg0: unknown) => void;

                              // 831 obf: d._bfc
                              mainLogic: (arg0: number) => void;

                              // 831 obf: d._cdp
                              gatherDrawCommands: (
                                  arg0: {
                                      append: (arg0: {
                                          field_7578: unknown;
                                          priority: number;
                                          field_7579: unknown;
                                          field_7580: unknown;
                                          field_7581: unknown;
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
            ).field_7578 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.SKYBOX;
            (var1 as { field_7579: unknown }).field_7579 = arg2;
            (var1 as { field_7580: unknown }).field_7580 = arg3;
            (var1 as { field_7581: unknown }).field_7581 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_7578: {
                        enableInner: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_5514: () => unknown;
                        method_5615: (arg0: unknown, arg1: unknown) => unknown;
                        method_5616: (arg0: unknown) => unknown;
                        mainLogic: (arg0: unknown) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    field_7579: unknown;
                    field_7580: unknown;
                    field_7581: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
