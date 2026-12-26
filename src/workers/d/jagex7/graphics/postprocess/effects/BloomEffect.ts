import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4_ } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { BloomQuality } from './BloomQuality';

// 831 obf: d.dfa.a
// 831 obf: d.dfa
export class BloomEffect extends Effect {
    // 831 obf: d._gep
    readonly method_5600: (arg0: number) => void;

    // 831 obf: d._ger
    readonly method_5601: (arg0?: unknown) => boolean;

    // 831 obf: d._ges
    readonly method_5602: (arg0: boolean) => void;

    // 831 obf: d._geu
    readonly method_5603: (arg0?: unknown) => number[];

    // 831 obf: d._gew
    readonly method_5604: (arg0: number[]) => void;

    // 831 obf: d._gey
    readonly method_5605: () => unknown;

    // 831 obf: d._gez
    readonly method_5606: () => unknown;

    // 831 obf: d._gfa
    readonly method_5607: () => unknown;

    // 831 obf: d._gfc
    readonly method_5608: () => unknown;

    // 831 obf: d._gfe
    readonly method_5609: (
        arg0: {
            // 831 obf: d.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 831 obf: d._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: d._efk
    override readonly enableInner: () => void;

    // 831 obf: d._efm
    override readonly disableInner: () => void;

    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._internal_cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 831 obf: d.dfa.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            method_5505: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_5506: () => void;
            bindOnscreenFramebuffer: (arg0: null) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('1782 ');
        }

        let method_8043: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[];
                // 831 obf: d._gen
                field_7573: number;
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._gem
                field_7570: number[];
                // 831 obf: d._geo
                field_7572: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_8044: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[];
                // 831 obf: d._gen
                field_7573: number;
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._gem
                field_7570: number[];
                // 831 obf: d._geo
                field_7572: number[];
            },
            arg1: number
        ) => boolean;
        let method_8046: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ) => void;
        let method_8047: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ) => void;
        let method_8048: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_8049: (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]) => void;

        let var8: typeof arg0.field_7452;
        let var9 = 0;
        super({ field_7473: EffectId.field_7469 });
        var8 = arg0.field_7452;

        const var10 = [1, 1, 1];
        const var11 = {
            field_7457: var10,
            field_7571: -1,
            field_7570: var10,
            field_7573: -1,
            field_7572: var10
        };
        const var12 = [
            [0.5, 0.25, 0.125, 0.125],
            [0.5, 0, 0.25, 0.25],
            [1, 0.5, 0.5, 0.5],
            [1, 1, 1, 1],
            [1, 1, 1, 1]
        ];
        let var13 = -1;
        let var14 = -1;
        let var15: number = BloomQuality.ULTRA$0;
        let var16 = false;
        let var17: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._qcr
            incRefCount: () => void;
        } | null = null;
        let var18: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._qcr
            incRefCount: () => void;
        } | null = null;
        let var19: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._qcr
            incRefCount: () => void;
        } | null = null;
        let var20: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._qcr
            incRefCount: () => void;
        } | null = null;
        let var21 = false;
        this.method_5600 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_5601 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_5602 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_5603 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_5604 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_5605 = () => {
            if (var17 !== null) {
                return var17.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5606 = () => {
            if (var18 !== null) {
                return var18.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5607 = () => {
            if (var19 !== null) {
                return var19.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5608 = () => {
            if (var20 !== null) {
                return var20.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5609 = (arg0, arg1: number): void => {
            method_8043(var11, arg0.slice(0), arg1);
        };

        method_8043 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7457 = arg1;
                arg0.field_7573 = -1;
                arg0.field_7571 = -1;
                arg0.field_7570 = arg1;
                arg0.field_7572 = arg1;
            } else {
                arg0.field_7570 = arg0.field_7457.slice(0);
                arg0.field_7571 = var9;
                arg0.field_7572 = arg1;
                arg0.field_7573 = var9 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var9 = arg0;
            method_8044(var11, var9);
        };

        method_8044 = (arg0, arg1: number) => {
            if (arg0.field_7573 >= arg1) {
                const var1 = (arg1 - arg0.field_7571) / (arg0.field_7573 - arg0.field_7571);
                for (let var2 = 0; var2 < arg0.field_7570.length; var2++) {
                    arg0.field_7457[var2] = arg0.field_7570[var2] + var1 * (arg0.field_7572[var2] - arg0.field_7570[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.decRefCount();
                var17 = null;
            }
            if (var18 !== null) {
                var18.decRefCount();
                var18 = null;
            }
            if (var19 !== null) {
                var19.decRefCount();
                var19 = null;
            }
            if (var20 !== null) {
                var20.decRefCount();
                var20 = null;
            }
            if (var24 !== undefined) {
                var24.method_5492();
                var24 = undefined;
            }
            if (var25 !== undefined) {
                var25.method_5492();
                var25 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5514 = (): void => {};

        const method_8045 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.disableInner();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.MEDIUM) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.ULTRA$0) {
                    var5 = var12[3];
                }

                var17 = var8.method_5505(var13 * var5![0], var14 * var5![0], false, false, true) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcs
                    decRefCount: () => void;

                    // 831 obf: d._qcr
                    incRefCount: () => void;
                } | null;
                var17!.incRefCount();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_5505(var13 * var5![1], var14 * var5![1], false, false, false) as {
                        // 831 obf: d._fpv
                        getColorTexture: () => unknown;

                        // 831 obf: d._qcs
                        decRefCount: () => void;

                        // 831 obf: d._qcr
                        incRefCount: () => void;
                    } | null;
                    var18!.incRefCount();
                }
                var19 = var8.method_5505(var13 * var5![2], var14 * var5![2], false, false, false) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcs
                    decRefCount: () => void;

                    // 831 obf: d._qcr
                    incRefCount: () => void;
                } | null;
                var19!.incRefCount();
                var20 = var8.method_5505(var13 * var5![3], var14 * var5![3], false, false, false) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcs
                    decRefCount: () => void;

                    // 831 obf: d._qcr
                    incRefCount: () => void;
                } | null;
                var20!.incRefCount();
                var22 = mat4_.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                (var24.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var24.set)(0, 0, var13, var14);
            }
        };

        this.perform = (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_8045(var1, var2);
            var8.enableDepth();
            method_8046(arg0, var17);
            let var3_2: {
                // 831 obf: d._fpv
                getColorTexture: () => unknown;
            } | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_8047(
                    var17!.getColorTexture() as Texture2D,
                    var18,
                    1 / (var17!.getColorTexture() as { getWidth: () => number }).getWidth(),
                    1 / (var17!.getColorTexture() as { getHeight: () => number }).getHeight()
                );
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_8048(
                var3_2!.getColorTexture() as Texture2D,
                var19,
                1 / (var3_2!.getColorTexture() as { getWidth: () => number }).getWidth(),
                0
            );
            method_8048(
                var19!.getColorTexture() as Texture2D,
                var20,
                0,
                1 / (var19!.getColorTexture() as { getWidth: () => number }).getWidth()
            );
            method_8049(var20!.getColorTexture() as Texture2D, arg0, arg1, arg2, arg3);
            var8.disableDepth();
        };

        method_8046 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7434.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_5477(ShaderElement.field_7311.id)!, var11.field_7457[0]);
            (method_8050 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_8050)(var1, arg1, var22);
            var8.method_5506();
        };

        method_8047 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7436.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform2f(var1.method_5477(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_8050 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_8050)(var1, arg1, var22);
            var8.method_5506();
        };

        method_8048 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            let var1: {
                // 831 obf: d._nke
                method_5477: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.ULTRA$0) {
                var1 = ShaderManager.getShader(ShaderType.field_7433.id, undefined) as {
                    // 831 obf: d._nke
                    method_5477: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_7432.id, undefined) as {
                    // 831 obf: d._nke
                    method_5477: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.bindShader as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.bindShader)(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id), var2);
            var8.gl.uniform2f(var1.method_5477(ShaderElement.uTextureStep.id), arg2, arg3);
            (method_8050 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_8050)(var1, arg1, var22);
            var8.method_5506();
        };

        method_8049 = (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7435.id, undefined);
            ShaderManager.bindShader(var1, true);
            let var2 = var8.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_7482, arg1.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5477(ShaderElement.uWobbleTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_5477(ShaderElement.field_7312.id)!, var11.field_7457[1]);
            var8.gl.uniform1f(var1.method_5477(ShaderElement.field_7313.id)!, var11.field_7457[2]);
            (
                method_8050 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_8050
            )(var1, arg2, var22, arg3, arg4);
            var8.method_5506();
        };

        const method_8050 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            (var8.bindOnscreenFramebuffer as ((arg0: typeof arg1) => void) & typeof var8.bindOnscreenFramebuffer)(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var25 === undefined) {
                    var25 = new ScreenQuad(var8);
                }
                const var3 = var13;
                const var4 = var14;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3;
                    const var8_2 = (arg3[1] + arg3[3]) / var4;
                    var25.set(arg4[0], arg4[1], arg4[2], arg4[3], var5, var6, var7, var8_2);
                } else {
                    (var25.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var25.set)(
                        arg4[0],
                        arg4[1],
                        arg4[2],
                        arg4[3]
                    );
                }
                var25.bind();
                arg2 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, var23);
            } else {
                var24!.bind();
            }
            var8.setBlendState(false);
            var8.gl.uniformMatrix4fv(arg0.method_5477(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var8.gl.FLOAT, false, 16, 0);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var8.gl.FLOAT, false, 16, 8);
            var8.gl.drawElements(var8.gl.TRIANGLES, 6, var8.gl.UNSIGNED_SHORT, 0);
        };
    }
}
