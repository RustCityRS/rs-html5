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

// 780 obf: e.dfa.a
// 780 obf: e.dfa
export class BloomEffect extends Effect {
    // 780 obf: e._gep
    readonly method_5359: (arg0: number) => void;

    // 780 obf: e._ger
    readonly method_5360: (arg0?: unknown) => boolean;

    // 780 obf: e._ges
    readonly method_5361: (arg0: boolean) => void;

    // 780 obf: e._geu
    readonly method_5362: (arg0?: unknown) => number[];

    // 780 obf: e._gew
    readonly method_5363: (arg0: number[]) => void;

    // 780 obf: e._gey
    readonly method_5364: () => unknown;

    // 780 obf: e._gez
    readonly method_5365: () => unknown;

    // 780 obf: e._gfa
    readonly method_5366: () => unknown;

    // 780 obf: e._gfc
    readonly method_5367: () => unknown;

    // 780 obf: e._gfe
    readonly method_5368: (
        arg0: {
            // 780 obf: e.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 780 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 780 obf: e._efk
    override readonly enableInner: () => void;

    // 780 obf: e._efm
    override readonly disableInner: () => void;

    // 780 obf: e._cjr
    override readonly clearInner: () => void;

    // 780 obf: e._cjs
    readonly method_5272: () => void;

    // 780 obf: e._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 780 obf: e.dfa.<init>
    constructor(arg0: {
        // 780 obf: e._bi
        field_7040: {
            method_5263: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_5264: () => void;
            bindOnscreenFramebuffer: (arg0: null) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7040 === undefined) {
            throw new Error('1782 ');
        }

        let method_7754: (
            arg0: {
                // 780 obf: e._gej
                field_7045: number[];
                // 780 obf: e._gen
                field_7163: number;
                // 780 obf: e._gel
                field_7161: number;
                // 780 obf: e._gem
                field_7160: number[];
                // 780 obf: e._geo
                field_7162: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7755: (
            arg0: {
                // 780 obf: e._gej
                field_7045: number[];
                // 780 obf: e._gen
                field_7163: number;
                // 780 obf: e._gel
                field_7161: number;
                // 780 obf: e._gem
                field_7160: number[];
                // 780 obf: e._geo
                field_7162: number[];
            },
            arg1: number
        ) => boolean;
        let method_7757: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ) => void;
        let method_7758: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ) => void;
        let method_7759: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_7760: (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]) => void;

        let var8: typeof arg0.field_7040;
        let var9 = 0;
        super({ field_7062: EffectId.field_7058 });
        var8 = arg0.field_7040;

        const var10 = [1, 1, 1];
        const var11 = {
            field_7045: var10,
            field_7161: -1,
            field_7160: var10,
            field_7163: -1,
            field_7162: var10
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
            // 780 obf: e._fpv
            getColorTexture: () => unknown;

            // 780 obf: e._qcs
            decRefCount: () => void;

            // 780 obf: e._qcr
            incRefCount: () => void;
        } | null = null;
        let var18: {
            // 780 obf: e._fpv
            getColorTexture: () => unknown;

            // 780 obf: e._qcs
            decRefCount: () => void;

            // 780 obf: e._qcr
            incRefCount: () => void;
        } | null = null;
        let var19: {
            // 780 obf: e._fpv
            getColorTexture: () => unknown;

            // 780 obf: e._qcs
            decRefCount: () => void;

            // 780 obf: e._qcr
            incRefCount: () => void;
        } | null = null;
        let var20: {
            // 780 obf: e._fpv
            getColorTexture: () => unknown;

            // 780 obf: e._qcs
            decRefCount: () => void;

            // 780 obf: e._qcr
            incRefCount: () => void;
        } | null = null;
        let var21 = false;
        this.method_5359 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_5360 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_5361 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_5362 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_5363 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_5364 = () => {
            if (var17 !== null) {
                return var17.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5365 = () => {
            if (var18 !== null) {
                return var18.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5366 = () => {
            if (var19 !== null) {
                return var19.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5367 = () => {
            if (var20 !== null) {
                return var20.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_5368 = (arg0, arg1: number): void => {
            method_7754(var11, arg0.slice(0), arg1);
        };

        method_7754 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7045 = arg1;
                arg0.field_7163 = -1;
                arg0.field_7161 = -1;
                arg0.field_7160 = arg1;
                arg0.field_7162 = arg1;
            } else {
                arg0.field_7160 = arg0.field_7045.slice(0);
                arg0.field_7161 = var9;
                arg0.field_7162 = arg1;
                arg0.field_7163 = var9 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var9 = arg0;
            method_7755(var11, var9);
        };

        method_7755 = (arg0, arg1: number) => {
            if (arg0.field_7163 >= arg1) {
                const var1 = (arg1 - arg0.field_7161) / (arg0.field_7163 - arg0.field_7161);
                for (let var2 = 0; var2 < arg0.field_7160.length; var2++) {
                    arg0.field_7045[var2] = arg0.field_7160[var2] + var1 * (arg0.field_7162[var2] - arg0.field_7160[var2]);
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
                var24.method_5250();
                var24 = undefined;
            }
            if (var25 !== undefined) {
                var25.method_5250();
                var25 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5272 = (): void => {};

        const method_7756 = (arg0: number, arg1: number, arg2?: unknown): void => {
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

                var17 = var8.method_5263(var13 * var5![0], var14 * var5![0], false, false, true) as {
                    // 780 obf: e._fpv
                    getColorTexture: () => unknown;

                    // 780 obf: e._qcs
                    decRefCount: () => void;

                    // 780 obf: e._qcr
                    incRefCount: () => void;
                } | null;
                var17!.incRefCount();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_5263(var13 * var5![1], var14 * var5![1], false, false, false) as {
                        // 780 obf: e._fpv
                        getColorTexture: () => unknown;

                        // 780 obf: e._qcs
                        decRefCount: () => void;

                        // 780 obf: e._qcr
                        incRefCount: () => void;
                    } | null;
                    var18!.incRefCount();
                }
                var19 = var8.method_5263(var13 * var5![2], var14 * var5![2], false, false, false) as {
                    // 780 obf: e._fpv
                    getColorTexture: () => unknown;

                    // 780 obf: e._qcs
                    decRefCount: () => void;

                    // 780 obf: e._qcr
                    incRefCount: () => void;
                } | null;
                var19!.incRefCount();
                var20 = var8.method_5263(var13 * var5![3], var14 * var5![3], false, false, false) as {
                    // 780 obf: e._fpv
                    getColorTexture: () => unknown;

                    // 780 obf: e._qcs
                    decRefCount: () => void;

                    // 780 obf: e._qcr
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
            method_7756(var1, var2);
            var8.enableDepth();
            method_7757(arg0, var17);
            let var3_2: {
                // 780 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7758(
                    var17!.getColorTexture() as Texture2D,
                    var18,
                    1 / (var17!.getColorTexture() as { getWidth: () => number }).getWidth(),
                    1 / (var17!.getColorTexture() as { getHeight: () => number }).getHeight()
                );
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7759(
                var3_2!.getColorTexture() as Texture2D,
                var19,
                1 / (var3_2!.getColorTexture() as { getWidth: () => number }).getWidth(),
                0
            );
            method_7759(
                var19!.getColorTexture() as Texture2D,
                var20,
                0,
                1 / (var19!.getColorTexture() as { getWidth: () => number }).getWidth()
            );
            method_7760(var20!.getColorTexture() as Texture2D, arg0, arg1, arg2, arg3);
            var8.disableDepth();
        };

        method_7757 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7023.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7070, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_5235(ShaderElement.field_6902.id)!, var11.field_7045[0]);
            (method_7761 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7761)(var1, arg1, var22);
            var8.method_5264();
        };

        method_7758 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7025.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7070, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform2f(var1.method_5235(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_7761 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7761)(var1, arg1, var22);
            var8.method_5264();
        };

        method_7759 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            let var1: {
                // 780 obf: e._nke
                method_5235: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.ULTRA$0) {
                var1 = ShaderManager.getShader(ShaderType.field_7022.id, undefined) as {
                    // 780 obf: e._nke
                    method_5235: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_7021.id, undefined) as {
                    // 780 obf: e._nke
                    method_5235: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.bindShader as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.bindShader)(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_7070, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id), var2);
            var8.gl.uniform2f(var1.method_5235(ShaderElement.uTextureStep.id), arg2, arg3);
            (method_7761 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7761)(var1, arg1, var22);
            var8.method_5264();
        };

        method_7760 = (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7024.id, undefined);
            ShaderManager.bindShader(var1, true);
            let var2 = var8.bindTexture(TextureUnits.field_7070, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_7071, arg1.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_5235(ShaderElement.uWobbleTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_5235(ShaderElement.field_6903.id)!, var11.field_7045[1]);
            var8.gl.uniform1f(var1.method_5235(ShaderElement.field_6904.id)!, var11.field_7045[2]);
            (
                method_7761 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7761
            )(var1, arg2, var22, arg3, arg4);
            var8.method_5264();
        };

        const method_7761 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var8.gl.uniformMatrix4fv(arg0.method_5235(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var8.gl.FLOAT, false, 16, 0);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var8.gl.FLOAT, false, 16, 8);
            var8.gl.drawElements(var8.gl.TRIANGLES, 6, var8.gl.UNSIGNED_SHORT, 0);
        };
    }
}
