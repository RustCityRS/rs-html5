import type { Packet } from '../../../bytepacking/Packet';
import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { mat4 } from '../../../glMatrix/mat4';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 855 obf: bootstrap.xh.a
// 855 obf: bootstrap.xh
export class ColourCorrectionEffect extends Effect {
    // 855 obf: bootstrap._eme
    readonly method_589: (arg0: number[], arg1: number[], arg2: number) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._emk
    override readonly method_374: () => boolean;

    // 855 obf: bootstrap._dnx
    readonly method_442: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 855 obf: bootstrap.xh.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: typeof RT7Core;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
    }) {
        if (arg0.field_129 === undefined || arg0.js5ResourceProvider == undefined) {
            throw new Error('928 ');
        }

        let method_7629: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: number[][];
                // 855 obf: bootstrap._elv
                field_806: number[][];
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: number[][];
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: number[][],
            arg2: number
        ) => void;
        let method_7631: (
            arg0: {
                // 855 obf: bootstrap._els
                field_737: number[][];
                // 855 obf: bootstrap._elv
                field_806: number[][];
                // 855 obf: bootstrap._elu
                field_807: number;
                // 855 obf: bootstrap._elz
                field_808: number[][];
                // 855 obf: bootstrap._elx
                field_809: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5: {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        };
        let var6 = 0;
        super({ field_662: EffectId.field_745 });
        var4 = arg0.field_129;
        var5 = arg0.js5ResourceProvider;

        const var7 = new LRUCache<Texture2D>({
            cacheSize: 12,

            // 855 obf: bootstrap.xh._qk
            method_452(arg0: Texture2D): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.xh._ql
            method_451(arg0: Texture2D): void {
                arg0.method_91();
            }
        });
        const var8 = [
            [-1, 0],
            [-1, 0],
            [-1, 0]
        ];
        const var9 = {
            field_737: var8,
            field_807: -1,
            field_806: var8,
            field_809: -1,
            field_808: var8
        };
        let var10 = true;
        let var11 = true;
        let var12 = -1;
        let var13 = -1;
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        this.method_589 = (arg0: number[], arg1: number[], arg2: number): void => {
            method_7629(
                var9,
                [
                    [arg0[0], arg1[0]],
                    [arg0[1], arg1[1]],
                    [arg0[2], arg1[2]]
                ],
                arg2
            );
        };

        method_7629 = (arg0, arg1: number[][], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_737 = arg1;
            } else if (method_7630(arg0.field_737, arg1)) {
                arg2 = 0;
            } else {
                arg0.field_806 = arg0.field_737.slice(0);
                arg0.field_807 = var6;
                arg0.field_808 = arg1;
                arg0.field_809 = var6 + arg2;
                var10 = method_7630(arg0.field_806, var8);
                var11 = method_7630(arg0.field_808, var8);
            }
        };

        const method_7630 = (arg0: number[][], arg1: number[][]): boolean =>
            !(
                arg0[0][0] !== arg1[0][0] ||
                arg0[0][1] !== arg1[0][1] ||
                arg0[1][0] !== arg1[1][0] ||
                arg0[1][1] !== arg1[1][1] ||
                arg0[2][0] !== arg1[2][0] ||
                arg0[2][1] !== arg1[2][1]
            );

        this.method_124 = (arg0: number): void => {
            var6 = arg0;
            method_7631(var9, var6);
            var7.method_454(100);
        };

        method_7631 = (arg0, arg1: number) => {
            if (arg0.field_809 >= arg1) {
                let var1 = (arg1 - arg0.field_807) / (arg0.field_809 - arg0.field_807);
                if (var11) {
                    var1 = 1 - var1;
                    arg0.field_737 = arg0.field_806;
                    arg0.field_737[0][1] *= var1;
                    arg0.field_737[1][1] *= var1;
                    arg0.field_737[2][1] *= var1;
                } else if (var10) {
                    arg0.field_737 = arg0.field_808;
                    arg0.field_737[0][1] *= var1;
                    arg0.field_737[1][1] *= var1;
                    arg0.field_737[2][1] *= var1;
                } else {
                    const var2 = 1 - var1;
                    const var3 = new Array<number[]>(0);
                    for (let var4 = 0; var4 < 3; var4++) {
                        if (arg0.field_806[var4][0] > -1) {
                            var3[var3.length] = [arg0.field_806[var4][0], arg0.field_806[var4][1] * var2];
                        }
                    }
                    for (let var5 = 0; var5 < 3; var5++) {
                        if (+arg0.field_808[var5 * 2] > -1) {
                            const var6 = arg0.field_808[var5][1] * var1;
                            for (let var7 = 0; var7 < 3; var7++) {
                                if (var3[var7][0] === arg0.field_808[var5][0]) {
                                    var3[var7][1] += var6;
                                    break;
                                } else if (var7 === 2) {
                                    var3[var3.length] = [arg0.field_808[var5][0], var6];
                                }
                            }
                        }
                    }
                    let var8 = 0;
                    if (var3.length < 4) {
                        for (let var9 = 0; var9 < var3.length; var9++) {
                            arg0.field_737[var9] = var3[var9];
                            var8++;
                        }
                        for (let var10_2 = var8; var10_2 < 3; var10_2++) {
                            arg0.field_737[var10_2][0] = -1;
                            arg0.field_737[var10_2][1] = 0;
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
                        const var15 = (globalThis as typeof globalThis & { field_839: number }).field_839 / +var13;
                        for (let var16 = 0; var16 < 3; var16++) {
                            arg0.field_737[var16][0] = var3[var16][0];
                            arg0.field_737[var16][1] = var3[var16][0] * var15;
                        }
                    }
                }

                return true;
            } else {
                return false;
            }
        };

        this.method_371 = (): void => {};

        this.method_372 = (): void => {
            if (var16 !== undefined) {
                var16.releaseResources();
                var16 = undefined;
            }
            if (var17 !== undefined) {
                var17.releaseResources();
                var17 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_441 = (): void => {};

        this.method_374 = (): boolean => {
            const var1 = var9.field_737;
            if (var1[0][0] !== -1 || var1[1][0] !== -1 || var1[2][0] !== -1) {
                return false;
            }
            if (var1[0][1] !== 0 || var1[1][1] !== 0 || var1[2][1] !== 0) {
                return false;
            }
            return true;
        };

        const method_7632 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var12 !== var1 || var13 !== var2) {
                var12 = var1;
                var13 = var2;
                var14 = mat4.ortho(0, var12, 0, var13, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var12, var13);
            } else if (var16 === undefined) {
                var16 = new ScreenQuad(var4);
                var16.set(0, 0, var12, var13);
            }
        };

        const method_7633 = (arg0: number) => {
            if (arg0 === -1) {
                return null;
            }
            const var1 = var7.find(arg0);
            if (var1 !== null) {
                return var1;
            }
            let var2 = var5.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_324, Priority.HIGH);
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
            var4_2.method_105();
            var7.put(var4_2, 1, arg0);
            return var4_2;
        };

        this.method_442 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7632(var1, var2);
            var4.method_429();
            const var3 = var9.field_737;
            let var4_2: GLProgram | null = null;
            if (var3[2][0] > -1) {
                var4_2 = ShaderManager.method_391(ShaderType.field_721.id, undefined);
            } else if (var3[1][0] > -1) {
                var4_2 = ShaderManager.method_391(ShaderType.field_720.id, undefined);
            } else {
                var4_2 = ShaderManager.method_391(ShaderType.field_719.id, undefined);
            }

            ShaderManager.method_425(var4_2, true);
            const gl = var4.gl!;
            let var5 = var4.bindTexture(TextureUnits.field_104, arg0.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_407(ShaderElement.field_218.id)!, var5);
            if (var3[0][0] > -1) {
                const var6: Texture2D | null = method_7633(var3[0][0]);
                if (var6 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_106, var6.method_101(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_407(ShaderElement.field_226.id)!, var5);
                }
            }
            if (var3[1][0] > -1) {
                const var7: Texture2D | null = method_7633(var3[1][0]);
                if (var7 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_107, var7.method_101(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_407(ShaderElement.field_227.id)!, var5);
                }
            }
            if (var3[2][0] > -1) {
                const var8: Texture2D | null = method_7633(var3[2][0]);
                if (var8 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_108, var8.method_101(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_407(ShaderElement.field_228.id)!, var5);
                }
            }
            const var9_2 = 1 - (var3[0][1] + var3[1][1] + var3[2][1]);
            gl.uniform4f(var4_2.method_407(ShaderElement.uColourRemapWeightings.id)!, var9_2, var3[0][1], var3[1][1], var3[2][1]);
            var4.bindOnscreenFramebuffer(arg1);
            const var10 = var4.getCanvasWidth();
            const var11 = var4.getCanvasHeight();
            var4.method_203(0, 0, var10, var11);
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
                    var17.set(arg3[0], arg3[1], arg3[2], arg3[3]);
                }
                var17.bind();
                var12 = mat4.ortho(0, var10, 0, var11, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var4.setBlendState(false);
            (gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof var12) => void) & typeof gl.uniformMatrix4fv)(
                var4_2.method_407(ShaderElement.field_171.id)!,
                false,
                var12
            );
            gl.vertexAttribPointer(var4_2.method_409(ShaderElement.field_290.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_409(ShaderElement.field_297.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_430();
        };
    }
}
