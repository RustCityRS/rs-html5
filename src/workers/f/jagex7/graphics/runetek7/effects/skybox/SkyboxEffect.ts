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

// 789 obf: f.fnq.a
// 789 obf: f.fnq
export class SkyboxEffect extends Effect {
    // 789 obf: f._efk
    override readonly enableInner: () => void;

    // 789 obf: f._ejp
    readonly getShader: (arg0: boolean) => unknown;

    // 789 obf: f._cju
    readonly perform: (
        arg0: {
            getEffect: (arg0: number) => {
                isEnabled: () => boolean;
                bind: (arg0: { method_6368: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown }) => void;
            };
            method_6456: (arg0: { method_6368: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number }) => void;
        },
        arg1: {
            // 789 obf: f._eut
            getNearBottomRightCorner: (arg0: Float32Array) => void;

            // 789 obf: f._eva
            getFarBottomRightCorner: (arg0: Float32Array) => void;

            // 789 obf: f._euv
            getNearBottomLeftCorner: (arg0: Float32Array) => void;

            // 789 obf: f._evb
            getFarBottomLeftCorner: (arg0: Float32Array) => void;

            // 789 obf: f._eus
            getNearTopLeftCorner: (arg0: Float32Array) => void;

            // 789 obf: f._euz
            getFarTopLeftCorner: (arg0: Float32Array) => void;

            // 789 obf: f._eur
            getNearTopRightCorner: (arg0: Float32Array) => void;

            // 789 obf: f._eux
            getFarTopRightCorner: (arg0: Float32Array) => void;
        },
        arg2: Float32Array | number[],
        arg3: unknown
    ) => undefined;

    // 789 obf: f._cjr
    override readonly clearInner: () => void;

    // 789 obf: f._cjs
    readonly method_6416: () => void;

    // 789 obf: f._lqh
    readonly method_6457: (
        arg0: {
            // 789 obf: f._qcs
            decRefCount: () => void;

            // 789 obf: f._qcr
            incRefCount: () => void;
        },
        arg1: number
    ) => void;

    // 789 obf: f._lqf
    readonly method_6458: (arg0: unknown) => void;

    // 789 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 789 obf: f._cdp
    readonly gatherDrawCommands: (
        arg0: {
            append: (arg0: {
                field_8655: unknown;
                priority: number;
                _internal_lqi: unknown;
                _internal_lqk: unknown;
                field_8656: unknown;
                viewTransforms: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ) => void;

    // 789 obf: f.fnq.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: {
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            disableDepthMask: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            enableDepthMask: () => void;
            method_6420: () => void;
        };
    }) {
        if (arg0.field_8498 === undefined) {
            throw new Error('2638 ');
        }
        let method_8017: () => number;

        let var3: typeof arg0.field_8498;
        let var4 = 0;
        const var5 = {
            field_8657: undefined,
            field_8658: undefined,
            field_8652: -1,
            field_8654: -1
        };
        let var6: unknown = undefined;

        super({ field_8640: EffectId.SKYBOX });
        var3 = arg0.field_8498;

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

        const method_8016 = (
            arg0: {
                // 789 obf: f._eut
                getNearBottomRightCorner: (arg0: Float32Array) => void;

                // 789 obf: f._eva
                getFarBottomRightCorner: (arg0: Float32Array) => void;

                // 789 obf: f._euv
                getNearBottomLeftCorner: (arg0: Float32Array) => void;

                // 789 obf: f._evb
                getFarBottomLeftCorner: (arg0: Float32Array) => void;

                // 789 obf: f._eus
                getNearTopLeftCorner: (arg0: Float32Array) => void;

                // 789 obf: f._euz
                getFarTopLeftCorner: (arg0: Float32Array) => void;

                // 789 obf: f._eur
                getNearTopRightCorner: (arg0: Float32Array) => void;

                // 789 obf: f._eux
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
            const var3_2 = method_8017();
            let var4: {} | null | undefined = var5.field_8657;
            let var5_2: {} | null | undefined = var5.field_8658;
            if (var6 !== undefined) {
                var4 = var5_2 = var6;
            }
            if (var4 === undefined && var5_2 === undefined) {
                return;
            }
            method_8016(arg1, arg2);
            const var6_2 = this.getShader(var2);
            ShaderManager.bindShader(
                var6_2 as {
                    method_6369: () => number;
                    method_6357: () => unknown;
                    method_6367: () => void;
                    method_6360: () => void;
                    getID: () => number;
                    getEffectList: () => unknown;
                    method_6365: () => void;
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
                (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.uProjectionMatrix.id),
                false,
                var12
            );
            if (var4 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8376.id),
                    true
                );
                const var7 = var3.bindTexture(
                    TextureUnits.field_8496,
                    (var4 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8373.id),
                    var7
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8376.id),
                    false
                );
            }
            if (var5_2 !== undefined) {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8377.id),
                    true
                );
                const var8 = var3.bindTexture(
                    TextureUnits.field_8497,
                    (var5_2 as { getTextureId: () => unknown }).getTextureId(),
                    var3.gl.TEXTURE_CUBE_MAP
                );
                var3.gl.uniform1i(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8374.id),
                    var8
                );
            } else {
                (var3.gl.uniform1i as ((arg0: WebGLUniformLocation | null, arg1: boolean) => void) & typeof var3.gl.uniform1i)(
                    (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8377.id),
                    false
                );
            }
            if (var2 && var1_2 !== undefined) {
                var1_2.bind(var6_2 as { method_6368: (arg0: unknown) => unknown; getAttributeLocation: (arg0: unknown) => unknown });
            }
            if (arg0 !== undefined) {
                arg0.method_6456(var6_2 as { method_6368: (arg0: number) => unknown; getAttributeLocation: (arg0: number) => number });
            }
            var3.gl.uniform1f(
                (var6_2 as { method_6368: (arg0: number) => WebGLUniformLocation | null }).method_6368(ShaderElement.field_8375.id),
                method_8017()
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
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_8427.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                8
            );
            var3.gl.vertexAttribPointer(
                (var6_2 as { getAttributeLocation: (arg0: number) => number }).getAttributeLocation(ShaderElement.field_8428.id),
                3,
                var3.gl.FLOAT,
                true,
                32,
                20
            );
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
            var3.enableDepthMask();
            var3.method_6420();
        };

        this.clearInner = (): void => {};

        this.method_6416 = (): void => {};

        method_8017 = (): number => {
            if (var5.field_8652 < 0) {
                return 0;
            }
            return (var4 - var5.field_8652) / (var5.field_8654 - var5.field_8652);
        };

        this.method_6457 = (arg0, arg1: number): void => {
            if (arg1 < 1) {
                if (var5.field_8657 !== undefined) {
                    (var5.field_8657 as { decRefCount: () => void }).decRefCount();
                }
                (var5.field_8657 as
                    | {
                          // 789 obf: f._qcs
                          decRefCount: () => void;

                          // 789 obf: f._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_8657 !== undefined) {
                    (var5.field_8657 as { incRefCount: () => void }).incRefCount();
                }
                if (var5.field_8658 !== undefined) {
                    (var5.field_8658 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_8658 = undefined;
                var5.field_8652 = var5.field_8654 = -1;
            } else {
                if (var5.field_8658 !== undefined) {
                    if (var5.field_8657 !== undefined) {
                        (var5.field_8657 as { decRefCount: () => void }).decRefCount();
                    }
                    var5.field_8657 = var5.field_8658;
                }
                (var5.field_8658 as
                    | {
                          // 789 obf: f._qcs
                          decRefCount: () => void;

                          // 789 obf: f._qcr
                          incRefCount: () => void;
                      }
                    | undefined) = arg0;
                if (var5.field_8658 !== undefined) {
                    (var5.field_8658 as { incRefCount: () => void }).incRefCount();
                }
                var5.field_8652 = var4;
                var5.field_8654 = var4 + arg1;
            }
        };

        this.method_6458 = (arg0: unknown): void => {
            var6 = arg0;
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
            if (var5.field_8654 > 0 && var4 >= var5.field_8654) {
                var5.field_8654 = var5.field_8652 = -1;
                if (var5.field_8657 !== undefined) {
                    (var5.field_8657 as { decRefCount: () => void }).decRefCount();
                }
                var5.field_8657 = var5.field_8658;
                var5.field_8658 = undefined;
            }
        };
        class SkyboxEffectBInstanceImpl {
            // 789 obf: f.fnq.b._internal_lqi
            _internal_lqi: undefined;
            // 789 obf: f.fnq.b._internal_lqk
            _internal_lqk: undefined;
            // 789 obf: f.fnq.b._lql
            field_8656: undefined;
            // 789 obf: f.fnq.b._hwu
            viewTransforms: undefined;
            // 789 obf: f.enc._ccl
            shaderTypeID: unknown;
            // 789 obf: f.enc._cdr
            drawEyeDepth!: number;
            // 789 obf: f.enc._ewx
            field_8471: unknown;
            // 789 obf: f.enc._fem
            field_8472!: boolean;
            // 789 obf: f.enc._fen
            field_8473!: number;
            // 789 obf: f.enc._fep
            field_8474!: boolean;

            // 789 obf: f.fnq.b.<init>
            constructor() {
                (BrowserRuntime.method_6262 as (arg0: SkyboxEffectBInstanceImpl, arg1: typeof DrawCommand) => void)(this, DrawCommand);
                this._internal_lqi = undefined;
                this._internal_lqk = undefined;
                this.field_8656 = undefined;
                this.viewTransforms = undefined;
            }

            // 789 obf: f.fnq.b._cdf
            execute(): void;
            execute(this: SkyboxEffectBInstanceImpl): void {
                (
                    this as SkyboxEffectBInstanceImpl & {
                        field_8655: { perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void };
                    }
                ).field_8655.perform(this.viewTransforms, this._internal_lqi, this._internal_lqk, this.field_8656);
            }
            static {
                Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
                Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
                Object.defineProperty(this.prototype, 'field_8278', { value: this, enumerable: true, configurable: true, writable: true });
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
            }
        }

        const method_8018 = () => {
            return new SkyboxEffectBInstanceImpl();
        };

        this.gatherDrawCommands = (
            arg0: {
                append: (arg0: {
                    field_8655: {
                        enableInner: () => unknown;
                        getShader: (arg0: boolean) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_6416: () => unknown;
                        method_6457: (arg0: unknown, arg1: number) => unknown;
                        method_6458: (arg0: unknown) => unknown;
                        mainLogic: (arg0: number) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    _internal_lqi: unknown;
                    _internal_lqk: unknown;
                    field_8656: unknown;
                    viewTransforms: unknown;
                }) => void;
            },
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown
        ): void => {
            const var1 = DrawCommandPool.allocate(DrawCommandType.SKYBOX, method_8018);
            (
                var1 as {
                    field_8655:
                        | (Effect & {
                              // 789 obf: f._efk
                              enableInner: () => void;

                              // 789 obf: f._ejp
                              getShader: (arg0: boolean) => unknown;

                              // 789 obf: f._cju
                              perform: (
                                  arg0: {
                                      getEffect: (arg0: number) => {
                                          isEnabled: () => boolean;
                                          bind: (arg0: {
                                              method_6368: (arg0: unknown) => unknown;
                                              getAttributeLocation: (arg0: unknown) => unknown;
                                          }) => void;
                                      };
                                      method_6456: (arg0: {
                                          method_6368: (arg0: number) => unknown;
                                          getAttributeLocation: (arg0: number) => number;
                                      }) => void;
                                  },
                                  arg1: {
                                      // 789 obf: f._eut
                                      getNearBottomRightCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._eva
                                      getFarBottomRightCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._euv
                                      getNearBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._evb
                                      getFarBottomLeftCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._eus
                                      getNearTopLeftCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._euz
                                      getFarTopLeftCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._eur
                                      getNearTopRightCorner: (arg0: Float32Array) => void;

                                      // 789 obf: f._eux
                                      getFarTopRightCorner: (arg0: Float32Array) => void;
                                  },
                                  arg2: Float32Array | number[],
                                  arg3: unknown
                              ) => undefined;

                              // 789 obf: f._cjr
                              clearInner: () => void;

                              // 789 obf: f._cjs
                              method_6416: () => void;

                              // 789 obf: f._lqh
                              method_6457: (
                                  arg0: {
                                      // 789 obf: f._qcs
                                      decRefCount: () => void;

                                      // 789 obf: f._qcr
                                      incRefCount: () => void;
                                  },
                                  arg1: number
                              ) => void;

                              // 789 obf: f._lqf
                              method_6458: (arg0: unknown) => void;

                              // 789 obf: f._bfc
                              mainLogic: (arg0: number) => void;

                              // 789 obf: f._cdp
                              gatherDrawCommands: (
                                  arg0: {
                                      append: (arg0: {
                                          field_8655: unknown;
                                          priority: number;
                                          _internal_lqi: unknown;
                                          _internal_lqk: unknown;
                                          field_8656: unknown;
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
            ).field_8655 = this;
            (var1 as { priority: number }).priority = DrawCommandPriority.SKYBOX;
            (var1 as { _internal_lqi: unknown })._internal_lqi = arg2;
            (var1 as { _internal_lqk: unknown })._internal_lqk = arg3;
            (var1 as { field_8656: unknown }).field_8656 = arg4;
            (var1 as { viewTransforms: unknown }).viewTransforms = arg1;
            arg0.append(
                var1 as {
                    field_8655: {
                        enableInner: () => unknown;
                        getShader: (arg0: unknown) => unknown;
                        perform: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        clearInner: () => unknown;
                        method_6416: () => unknown;
                        method_6457: (arg0: unknown, arg1: unknown) => unknown;
                        method_6458: (arg0: unknown) => unknown;
                        mainLogic: (arg0: unknown) => unknown;
                        gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    } | null;
                    priority: number;
                    _internal_lqi: unknown;
                    _internal_lqk: unknown;
                    field_8656: unknown;
                    viewTransforms: unknown;
                }
            );
        };
    }
}
