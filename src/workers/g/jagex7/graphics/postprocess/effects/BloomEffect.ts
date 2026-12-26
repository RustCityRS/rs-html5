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

// 783 obf: g.fea.a
// 783 obf: g.fea
export class BloomEffect extends Effect {
    // 783 obf: g._gep
    readonly method_6421: (arg0: number) => void;

    // 783 obf: g._ger
    readonly method_6422: (arg0?: unknown) => boolean;

    // 783 obf: g._ges
    readonly method_6423: (arg0: boolean) => void;

    // 783 obf: g._geu
    readonly method_6424: (arg0?: unknown) => number[];

    // 783 obf: g._gew
    readonly method_6425: (arg0: number[]) => void;

    // 783 obf: g._gey
    readonly method_6426: () => unknown;

    // 783 obf: g._gez
    readonly method_6427: () => unknown;

    // 783 obf: g._gfa
    readonly method_6428: () => unknown;

    // 783 obf: g._gfc
    readonly method_6429: () => unknown;

    // 783 obf: g._gfe
    readonly method_6430: (
        arg0: {
            // 783 obf: g.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 783 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 783 obf: g._efk
    override readonly enableInner: () => void;

    // 783 obf: g._efm
    override readonly disableInner: () => void;

    // 783 obf: g._cjr
    override readonly clearInner: () => void;

    // 783 obf: g._cjs
    readonly method_6332: () => void;

    // 783 obf: g._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 783 obf: g.fea.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: {
            method_6234: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_6336: () => void;
            bindOnscreenFramebuffer: (arg0: null) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_8390 === undefined) {
            throw new Error('2506 ');
        }

        let method_7940: (
            arg0: {
                // 783 obf: g._gej
                field_8482: number[];
                // 783 obf: g._gen
                field_8546: number;
                // 783 obf: g._gel
                field_8544: number;
                // 783 obf: g._gem
                field_8543: number[];
                // 783 obf: g._geo
                field_8545: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7941: (
            arg0: {
                // 783 obf: g._gej
                field_8482: number[];
                // 783 obf: g._gen
                field_8546: number;
                // 783 obf: g._gel
                field_8544: number;
                // 783 obf: g._gem
                field_8543: number[];
                // 783 obf: g._geo
                field_8545: number[];
            },
            arg1: number
        ) => boolean;
        let method_7943: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ) => void;
        let method_7944: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ) => void;
        let method_7945: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_7946: (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]) => void;

        let var8: typeof arg0.field_8390;
        let var9 = 0;
        super({ field_8532: EffectId.field_8408 });
        var8 = arg0.field_8390;

        const var10 = [1, 1, 1];
        const var11 = {
            field_8482: var10,
            field_8544: -1,
            field_8543: var10,
            field_8546: -1,
            field_8545: var10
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
            // 783 obf: g._fpv
            getColorTexture: () => unknown;

            // 783 obf: g._qcs
            decRefCount: () => void;

            // 783 obf: g._qcr
            incRefCount: () => void;
        } | null = null;
        let var18: {
            // 783 obf: g._fpv
            getColorTexture: () => unknown;

            // 783 obf: g._qcs
            decRefCount: () => void;

            // 783 obf: g._qcr
            incRefCount: () => void;
        } | null = null;
        let var19: {
            // 783 obf: g._fpv
            getColorTexture: () => unknown;

            // 783 obf: g._qcs
            decRefCount: () => void;

            // 783 obf: g._qcr
            incRefCount: () => void;
        } | null = null;
        let var20: {
            // 783 obf: g._fpv
            getColorTexture: () => unknown;

            // 783 obf: g._qcs
            decRefCount: () => void;

            // 783 obf: g._qcr
            incRefCount: () => void;
        } | null = null;
        let var21 = false;
        this.method_6421 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_6422 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_6423 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_6424 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_6425 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_6426 = () => {
            if (var17 !== null) {
                return var17.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_6427 = () => {
            if (var18 !== null) {
                return var18.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_6428 = () => {
            if (var19 !== null) {
                return var19.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_6429 = () => {
            if (var20 !== null) {
                return var20.getColorTexture();
            } else {
                return null;
            }
        };

        this.method_6430 = (arg0, arg1: number): void => {
            method_7940(var11, arg0.slice(0), arg1);
        };

        method_7940 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8482 = arg1;
                arg0.field_8546 = -1;
                arg0.field_8544 = -1;
                arg0.field_8543 = arg1;
                arg0.field_8545 = arg1;
            } else {
                arg0.field_8543 = arg0.field_8482.slice(0);
                arg0.field_8544 = var9;
                arg0.field_8545 = arg1;
                arg0.field_8546 = var9 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var9 = arg0;
            method_7941(var11, var9);
        };

        method_7941 = (arg0, arg1: number) => {
            if (arg0.field_8546 >= arg1) {
                const var1 = (arg1 - arg0.field_8544) / (arg0.field_8546 - arg0.field_8544);
                for (let var2 = 0; var2 < arg0.field_8543.length; var2++) {
                    arg0.field_8482[var2] = arg0.field_8543[var2] + var1 * (arg0.field_8545[var2] - arg0.field_8543[var2]);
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
                var24.method_6335();
                var24 = undefined;
            }
            if (var25 !== undefined) {
                var25.method_6335();
                var25 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_6332 = (): void => {};

        const method_7942 = (arg0: number, arg1: number, arg2?: unknown): void => {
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

                var17 = var8.method_6234(var13 * var5![0], var14 * var5![0], false, false, true) as {
                    // 783 obf: g._fpv
                    getColorTexture: () => unknown;

                    // 783 obf: g._qcs
                    decRefCount: () => void;

                    // 783 obf: g._qcr
                    incRefCount: () => void;
                } | null;
                var17!.incRefCount();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_6234(var13 * var5![1], var14 * var5![1], false, false, false) as {
                        // 783 obf: g._fpv
                        getColorTexture: () => unknown;

                        // 783 obf: g._qcs
                        decRefCount: () => void;

                        // 783 obf: g._qcr
                        incRefCount: () => void;
                    } | null;
                    var18!.incRefCount();
                }
                var19 = var8.method_6234(var13 * var5![2], var14 * var5![2], false, false, false) as {
                    // 783 obf: g._fpv
                    getColorTexture: () => unknown;

                    // 783 obf: g._qcs
                    decRefCount: () => void;

                    // 783 obf: g._qcr
                    incRefCount: () => void;
                } | null;
                var19!.incRefCount();
                var20 = var8.method_6234(var13 * var5![3], var14 * var5![3], false, false, false) as {
                    // 783 obf: g._fpv
                    getColorTexture: () => unknown;

                    // 783 obf: g._qcs
                    decRefCount: () => void;

                    // 783 obf: g._qcr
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
            method_7942(var1, var2);
            var8.enableDepth();
            method_7943(arg0, var17);
            let var3_2: {
                // 783 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7944(
                    var17!.getColorTexture() as Texture2D,
                    var18,
                    1 / (var17!.getColorTexture() as { getWidth: () => number }).getWidth(),
                    1 / (var17!.getColorTexture() as { getHeight: () => number }).getHeight()
                );
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7945(
                var3_2!.getColorTexture() as Texture2D,
                var19,
                1 / (var3_2!.getColorTexture() as { getWidth: () => number }).getWidth(),
                0
            );
            method_7945(
                var19!.getColorTexture() as Texture2D,
                var20,
                0,
                1 / (var19!.getColorTexture() as { getWidth: () => number }).getWidth()
            );
            method_7946(var20!.getColorTexture() as Texture2D, arg0, arg1, arg2, arg3);
            var8.disableDepth();
        };

        method_7943 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8516.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_6284(ShaderElement.field_8260.id)!, var11.field_8482[0]);
            (method_7947 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7947)(var1, arg1, var22);
            var8.method_6336();
        };

        method_7944 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; decRefCount: () => void; incRefCount: () => void } | null,
            arg2: number,
            arg3: number
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8518.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
            var8.gl.uniform2f(var1.method_6284(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_7947 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7947)(var1, arg1, var22);
            var8.method_6336();
        };

        method_7945 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            let var1: {
                // 783 obf: g._nke
                method_6284: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.ULTRA$0) {
                var1 = ShaderManager.getShader(ShaderType.field_8515.id, undefined) as {
                    // 783 obf: g._nke
                    method_6284: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_8514.id, undefined) as {
                    // 783 obf: g._nke
                    method_6284: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.bindShader as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.bindShader)(var1, true);
            const var2 = var8.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id), var2);
            var8.gl.uniform2f(var1.method_6284(ShaderElement.uTextureStep.id), arg2, arg3);
            (method_7947 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7947)(var1, arg1, var22);
            var8.method_6336();
        };

        method_7946 = (arg0: Texture2D, arg1: Texture2D, arg2: unknown, arg3: number[], arg4: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8517.id, undefined);
            ShaderManager.bindShader(var1, true);
            let var2 = var8.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_8387, arg1.getTextureId(), var8.gl.TEXTURE_2D);
            var8.gl.uniform1i(var1.method_6284(ShaderElement.uWobbleTexture.id)!, var2);
            var8.gl.uniform1f(var1.method_6284(ShaderElement.field_8261.id)!, var11.field_8482[1]);
            var8.gl.uniform1f(var1.method_6284(ShaderElement.field_8262.id)!, var11.field_8482[2]);
            (
                method_7947 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7947
            )(var1, arg2, var22, arg3, arg4);
            var8.method_6336();
        };

        const method_7947 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var8.gl.uniformMatrix4fv(arg0.method_6284(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var8.gl.FLOAT, false, 16, 0);
            var8.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var8.gl.FLOAT, false, 16, 8);
            var8.gl.drawElements(var8.gl.TRIANGLES, 6, var8.gl.UNSIGNED_SHORT, 0);
        };
    }
}
