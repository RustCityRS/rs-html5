import type { Packet } from '../../../bytepacking/Packet';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { mat4_ } from '../../../glMatrix/mat4';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 831 obf: d.dvr.a
// 831 obf: d.dvr
export class ColourCorrectionEffect extends Effect {
    // 831 obf: d._goa
    readonly method_5645: (arg0: number[], arg1: number[], arg2: number) => void;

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

    // 831 obf: d._goe
    override readonly method_5494: () => boolean;

    // 831 obf: d._internal_cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2?: number[], arg3?: number[]) => void;

    // 831 obf: d.dvr.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
            disableDepth: () => void;
        };
        // 831 obf: d._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
    }) {
        if (arg0.field_7452 === undefined || arg0.js5ResourceProvider == undefined) {
            throw new Error('1799 ');
        }

        let method_8066: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[][];
                // 831 obf: d._gem
                field_7570: number[][];
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: number[][];
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: number[][],
            arg2: number
        ) => void;
        let method_8068: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[][];
                // 831 obf: d._gem
                field_7570: number[][];
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: number[][];
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: number
        ) => boolean;

        let var4: {
            // 831 obf: d._dkf
            enableDepth: () => void;

            // 831 obf: d.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 831 obf: d.gl
            gl: WebGLRenderingContext;

            // 831 obf: d._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 831 obf: d._bff
            getCanvasWidth: () => number;

            // 831 obf: d._bfh
            getCanvasHeight: () => number;

            // 831 obf: d._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: d._dkc
            setBlendState: (arg0: boolean) => void;

            // 831 obf: d._dkd
            disableDepth: () => void;
        };
        let var5: {
            // 831 obf: d.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        };
        let var6 = 0;
        super({ field_7473: EffectId.field_7470 });
        var4 = arg0.field_7452;
        var5 = arg0.js5ResourceProvider;

        const var7 = new LRUCache<Texture2D>({
            cacheSize: 12,

            // 831 obf: d.dvr._tv
            cacheAddListener(arg0: Texture2D): void {
                arg0.incRefCount();
            },

            // 831 obf: d.dvr._tw
            cacheRemoveListener(arg0: Texture2D): void {
                arg0.decRefCount();
            }
        });
        const var8 = [
            [-1, 0],
            [-1, 0],
            [-1, 0]
        ];
        const var9 = {
            field_7457: var8,
            field_7571: -1,
            field_7570: var8,
            field_7573: -1,
            field_7572: var8
        };
        let var10 = true;
        let var11 = true;
        let var12 = -1;
        let var13 = -1;
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        this.method_5645 = (arg0: number[], arg1: number[], arg2: number): void => {
            method_8066(
                var9,
                [
                    [arg0[0], arg1[0]],
                    [arg0[1], arg1[1]],
                    [arg0[2], arg1[2]]
                ],
                arg2
            );
        };

        method_8066 = (arg0, arg1: number[][], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7457 = arg1;
            } else if (method_8067(arg0.field_7457, arg1)) {
                arg2 = 0;
            } else {
                arg0.field_7570 = arg0.field_7457.slice(0);
                arg0.field_7571 = var6;
                arg0.field_7572 = arg1;
                arg0.field_7573 = var6 + arg2;
                var10 = method_8067(arg0.field_7570, var8);
                var11 = method_8067(arg0.field_7572, var8);
            }
        };

        const method_8067 = (arg0: number[][], arg1: number[][]): boolean =>
            !(
                arg0[0][0] !== arg1[0][0] ||
                arg0[0][1] !== arg1[0][1] ||
                arg0[1][0] !== arg1[1][0] ||
                arg0[1][1] !== arg1[1][1] ||
                arg0[2][0] !== arg1[2][0] ||
                arg0[2][1] !== arg1[2][1]
            );

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
            method_8068(var9, var6);
            var7.clean(100);
        };

        method_8068 = (arg0, arg1: number) => {
            if (arg0.field_7573 >= arg1) {
                let var1 = (arg1 - arg0.field_7571) / (arg0.field_7573 - arg0.field_7571);
                if (var11) {
                    var1 = 1 - var1;
                    arg0.field_7457 = arg0.field_7570;
                    arg0.field_7457[0][1] *= var1;
                    arg0.field_7457[1][1] *= var1;
                    arg0.field_7457[2][1] *= var1;
                } else if (var10) {
                    arg0.field_7457 = arg0.field_7572;
                    arg0.field_7457[0][1] *= var1;
                    arg0.field_7457[1][1] *= var1;
                    arg0.field_7457[2][1] *= var1;
                } else {
                    const var2 = 1 - var1;
                    const var3 = new Array<number[]>(0);
                    for (let var4 = 0; var4 < 3; var4++) {
                        if (arg0.field_7570[var4][0] > -1) {
                            var3[var3.length] = [arg0.field_7570[var4][0], arg0.field_7570[var4][1] * var2];
                        }
                    }
                    for (let var5 = 0; var5 < 3; var5++) {
                        if (+arg0.field_7572[var5 * 2] > -1) {
                            const var6 = arg0.field_7572[var5][1] * var1;
                            for (let var7 = 0; var7 < 3; var7++) {
                                if (var3[var7][0] === arg0.field_7572[var5][0]) {
                                    var3[var7][1] += var6;
                                    break;
                                } else if (var7 === 2) {
                                    var3[var3.length] = [arg0.field_7572[var5][0], var6];
                                }
                            }
                        }
                    }
                    let var8 = 0;
                    if (var3.length < 4) {
                        for (let var9 = 0; var9 < var3.length; var9++) {
                            arg0.field_7457[var9] = var3[var9];
                            var8++;
                        }
                        for (let var10_2 = var8; var10_2 < 3; var10_2++) {
                            arg0.field_7457[var10_2][0] = -1;
                            arg0.field_7457[var10_2][1] = 0;
                        }
                    } else {
                        let var11_2 = 0 as number | string;
                        for (let var12 = 0; var12 < var3.length; var12++) {
                            (var11_2 as string) += var3[var12];
                        }
                        var3.sort((arg0: number[], arg1: number[]): number => {
                            return arg0[1] - arg1[1];
                        });
                        let var13 = 0 as number | string;
                        for (let var14 = 0; var14 < 3; var14++) {
                            (var13 as string) += var3[var14];
                        }
                        const var15 = (globalThis as typeof globalThis & { field_7588: number }).field_7588 / +var13;
                        for (let var16 = 0; var16 < 3; var16++) {
                            arg0.field_7457[var16][0] = var3[var16][0];
                            arg0.field_7457[var16][1] = var3[var16][0] * var15;
                        }
                    }
                }

                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            if (var16 !== undefined) {
                var16.method_5492();
                var16 = undefined;
            }
            if (var17 !== undefined) {
                var17.method_5492();
                var17 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5514 = (): void => {};

        this.method_5494 = (): boolean => {
            const var1 = var9.field_7457;
            if (var1[0][0] !== -1 || var1[1][0] !== -1 || var1[2][0] !== -1) {
                return false;
            }
            if (var1[0][1] !== 0 || var1[1][1] !== 0 || var1[2][1] !== 0) {
                return false;
            }
            return true;
        };

        const method_8069 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var12 !== var1 || var13 !== var2) {
                var12 = var1;
                var13 = var2;
                var14 = mat4_.ortho(0, var12, 0, var13, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                (var16.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var16.set)(0, 0, var12, var13);
            } else if (var16 === undefined) {
                var16 = new ScreenQuad(var4);
                (var16.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var16.set)(0, 0, var12, var13);
            }
        };

        const method_8070 = (arg0: number) => {
            if (arg0 === -1) {
                return null;
            }
            const var1 = var7.find(arg0);
            if (var1 !== null) {
                return var1;
            }
            let var2 = var5.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.SHARED, Priority.HIGH);
            if (var2 === undefined) {
                return null;
            }
            if (var2 === null) {
                return null;
            }
            let var3 = RAWDecoder.loadSprite(var2 as Packet);
            const var4_2 = new (
                Texture2D as (new (
                    arg0: typeof var4,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(var4, var3.getWidth(), var3.getHeight(), var3.getRGBA(), false, true, false);
            (var3 as typeof var3 | null) = null;
            var2 = null;
            if (var4_2 === null) {
                return null;
            }
            var4_2.uploadState();
            var7.put(var4_2, 1, arg0);
            return var4_2;
        };

        this.perform = (arg0: Texture2D, arg1: unknown, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_8069(var1, var2);
            var4.enableDepth();
            const var3 = var9.field_7457;
            let var4_2: GLProgram | null = null;
            if (var3[2][0] > -1) {
                var4_2 = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_3.id, undefined);
            } else if (var3[1][0] > -1) {
                var4_2 = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_2.id, undefined);
            } else {
                var4_2 = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_1.id, undefined);
            }

            ShaderManager.bindShader(var4_2, true);
            let var5 = var4.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var4_2.method_5477(ShaderElement.uColorTexture.id)!, var5);
            if (var3[0][0] > -1) {
                const var6: Texture2D | null = method_8070(var3[0][0]);
                if (var6 !== null) {
                    var5 = var4.bindTexture(TextureUnits.COLOUR_REMAP_1, var6.getTextureId(), var4.gl.TEXTURE_2D);
                    var4.gl.uniform1i(var4_2.method_5477(ShaderElement.sColourRemapTex1.id)!, var5);
                }
            }
            if (var3[1][0] > -1) {
                const var7: Texture2D | null = method_8070(var3[1][0]);
                if (var7 !== null) {
                    var5 = var4.bindTexture(TextureUnits.COLOUR_REMAP_2, var7.getTextureId(), var4.gl.TEXTURE_2D);
                    var4.gl.uniform1i(var4_2.method_5477(ShaderElement.sColourRemapTex2.id)!, var5);
                }
            }
            if (var3[2][0] > -1) {
                const var8: Texture2D | null = method_8070(var3[2][0]);
                if (var8 !== null) {
                    var5 = var4.bindTexture(TextureUnits.COLOUR_REMAP_3, var8.getTextureId(), var4.gl.TEXTURE_2D);
                    var4.gl.uniform1i(var4_2.method_5477(ShaderElement.sColourRemapTex3.id)!, var5);
                }
            }
            const var9_2 = 1 - (var3[0][1] + var3[1][1] + var3[2][1]);
            var4.gl.uniform4f(var4_2.method_5477(ShaderElement.uColourRemapWeightings.id)!, var9_2, var3[0][1], var3[1][1], var3[2][1]);
            var4.bindOnscreenFramebuffer(arg1);
            const var10 = var4.getCanvasWidth();
            const var11 = var4.getCanvasHeight();
            var4.setViewport(0, 0, var10, var11);
            let var12 = var14;
            if (arg3 !== undefined) {
                if (var17 === undefined) {
                    var17 = new ScreenQuad(var4);
                }
                arg3[1] = var11 - (arg3[1] + arg3[3]);

                if (arg2 !== undefined && (arg2[0] !== 0 || arg2[1] !== 0 || arg2[2] !== var1 || arg2[3] !== var2)) {
                    arg2[1] = var2 - (arg2[1] + arg2[3]);
                    const var13 = arg2[0] / var1;
                    const var14_2 = arg2[1] / var2;
                    const var15_2 = (arg2[0] + arg2[2]) / var1;
                    const var16_2 = (arg2[1] + arg2[3]) / var2;
                    var17.set(arg3[0], arg3[1], arg3[2], arg3[3], var13, var14_2, var15_2, var16_2);
                } else {
                    (var17.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var17.set)(
                        arg3[0],
                        arg3[1],
                        arg3[2],
                        arg3[3]
                    );
                }
                var17.bind();
                var12 = mat4_.ortho(0, var10, 0, var11, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var4.setBlendState(false);
            (var4.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof var12) => void) & typeof var4.gl.uniformMatrix4fv)(
                var4_2.method_5477(ShaderElement.uProjectionMatrix.id)!,
                false,
                var12
            );
            var4.gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var4.gl.FLOAT, false, 16, 0);
            var4.gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var4.gl.FLOAT, false, 16, 8);
            var4.gl.drawElements(var4.gl.TRIANGLES, 6, var4.gl.UNSIGNED_SHORT, 0);
            var4.disableDepth();
        };
    }
}
