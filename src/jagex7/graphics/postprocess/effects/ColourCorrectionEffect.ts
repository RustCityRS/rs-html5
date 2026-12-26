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

// 780 obf: bootstrap.kz.b
// 780 obf: bootstrap.kz
export class ColourCorrectionEffect extends Effect {
    // 780 obf: bootstrap._eky
    readonly method_700: (arg0: number, arg1: number, arg2: number) => void;

    // 780 obf: bootstrap._rn
    readonly method_567: (arg0: number) => void;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._eld
    override readonly method_173: () => boolean;

    // 780 obf: bootstrap._dpb
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 780 obf: bootstrap.kz.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
    }) {
        if (arg0.field_266 === undefined || arg0.js5ResourceProvider == undefined) {
            throw new Error('756 ');
        }

        let method_7413: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[][];
                // 780 obf: bootstrap._eko
                field_820: number[][];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[][];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number[][],
            arg2: number
        ) => void;
        let method_7415: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[][];
                // 780 obf: bootstrap._eko
                field_820: number[][];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[][];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5: {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        };
        let var6 = 0;
        super({ field_397: EffectId.field_390 });
        var4 = arg0.field_266;
        var5 = arg0.js5ResourceProvider;

        const var7 = new LRUCache<Texture2D>({
            cacheSize: 12,

            // 780 obf: bootstrap.kz._qd
            method_527(arg0: Texture2D): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.kz._qe
            method_526(arg0: Texture2D): void {
                arg0.method_582();
            }
        });
        const var8 = [
            [-1, 0],
            [-1, 0],
            [-1, 0]
        ];
        const var9 = {
            field_279: var8,
            field_821: -1,
            field_820: var8,
            field_823: -1,
            field_822: var8
        };
        let var10 = true;
        let var11 = true;
        let var12 = -1;
        let var13 = -1;
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        this.method_700 = (arg0: number, arg1: number, arg2: number): void => {
            method_7413(
                var9,
                [
                    [arg0, arg1],
                    [-1, 0],
                    [-1, 0]
                ],
                arg2
            );
        };

        method_7413 = (arg0, arg1: number[][], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_279 = arg1;
            } else if (method_7414(arg0.field_279, arg1)) {
                arg2 = 0;
            } else {
                arg0.field_820 = arg0.field_279.slice(0);
                arg0.field_821 = var6;
                arg0.field_822 = arg1;
                arg0.field_823 = var6 + arg2;
                var10 = method_7414(arg0.field_820, var8);
                var11 = method_7414(arg0.field_822, var8);
            }
        };

        const method_7414 = (arg0: number[][], arg1: number[][]): boolean =>
            !(
                arg0[0][0] !== arg1[0][0] ||
                arg0[0][1] !== arg1[0][1] ||
                arg0[1][0] !== arg1[1][0] ||
                arg0[1][1] !== arg1[1][1] ||
                arg0[2][0] !== arg1[2][0] ||
                arg0[2][1] !== arg1[2][1]
            );

        this.method_567 = (arg0: number): void => {
            var6 = arg0;
            method_7415(var9, var6);
            var7.method_529(100);
        };

        method_7415 = (arg0, arg1: number) => {
            if (arg0.field_823 >= arg1) {
                let var1 = (arg1 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
                if (var11) {
                    var1 = 1 - var1;
                    arg0.field_279 = arg0.field_820;
                    arg0.field_279[0][1] *= var1;
                    arg0.field_279[1][1] *= var1;
                    arg0.field_279[2][1] *= var1;
                } else if (var10) {
                    arg0.field_279 = arg0.field_822;
                    arg0.field_279[0][1] *= var1;
                    arg0.field_279[1][1] *= var1;
                    arg0.field_279[2][1] *= var1;
                } else {
                    const var2 = 1 - var1;
                    const var3 = new Array<number[]>(0);
                    for (let var4 = 0; var4 < 3; var4++) {
                        if (arg0.field_820[var4][0] > -1) {
                            var3[var3.length] = [arg0.field_820[var4][0], arg0.field_820[var4][1] * var2];
                        }
                    }
                    for (let var5 = 0; var5 < 3; var5++) {
                        if (+arg0.field_822[var5 * 2] > -1) {
                            const var6 = arg0.field_822[var5][1] * var1;
                            for (let var7 = 0; var7 < 3; var7++) {
                                if (var3[var7][0] === arg0.field_822[var5][0]) {
                                    var3[var7][1] += var6;
                                    break;
                                } else if (var7 === 2) {
                                    var3[var3.length] = [arg0.field_822[var5][0], var6];
                                }
                            }
                        }
                    }
                    let var8 = 0;
                    if (var3.length < 4) {
                        for (let var9 = 0; var9 < var3.length; var9++) {
                            arg0.field_279[var9] = var3[var9];
                            var8++;
                        }
                        for (let var10_2 = var8; var10_2 < 3; var10_2++) {
                            arg0.field_279[var10_2][0] = -1;
                            arg0.field_279[var10_2][1] = 0;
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
                        const var15 = (globalThis as typeof globalThis & { field_908: number }).field_908 / +var13;
                        for (let var16 = 0; var16 < 3; var16++) {
                            arg0.field_279[var16][0] = var3[var16][0];
                            arg0.field_279[var16][1] = var3[var16][0] * var15;
                        }
                    }
                }

                return true;
            } else {
                return false;
            }
        };

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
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

        this.method_264 = (): void => {};

        this.method_173 = (): boolean => {
            const var1 = var9.field_279;
            if (var1[0][0] !== -1 || var1[1][0] !== -1 || var1[2][0] !== -1) {
                return false;
            }
            if (var1[0][1] !== 0 || var1[1][1] !== 0 || var1[2][1] !== 0) {
                return false;
            }
            return true;
        };

        const method_7416 = (arg0: number, arg1: number): void => {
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

        const method_7417 = (arg0: number) => {
            if (arg0 === -1) {
                return null;
            }
            const var1 = var7.find(arg0);
            if (var1 !== null) {
                return var1;
            }
            let var2 = var5.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_574, Priority.HIGH);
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
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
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
            var4_2.method_617();
            var7.put(var4_2, 1, arg0);
            return var4_2;
        };

        this.method_505 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7416(var1, var2);
            var4.method_569();
            const var3 = var9.field_279;
            let var4_2: GLProgram | null = null;
            if (var3[2][0] > -1) {
                var4_2 = ShaderManager.method_555(ShaderType.field_790.id, undefined);
            } else if (var3[1][0] > -1) {
                var4_2 = ShaderManager.method_555(ShaderType.field_789.id, undefined);
            } else {
                var4_2 = ShaderManager.method_555(ShaderType.field_788.id, undefined);
            }

            ShaderManager.method_564(var4_2, true);
            const gl = var4.gl!;
            let var5 = var4.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_149(ShaderElement.field_110.id)!, var5);
            if (var3[0][0] > -1) {
                const var6: Texture2D | null = method_7417(var3[0][0]);
                if (var6 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_810, var6.method_573(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_149(ShaderElement.field_118.id)!, var5);
                }
            }
            if (var3[1][0] > -1) {
                const var7: Texture2D | null = method_7417(var3[1][0]);
                if (var7 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_811, var7.method_573(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_149(ShaderElement.field_119.id)!, var5);
                }
            }
            if (var3[2][0] > -1) {
                const var8: Texture2D | null = method_7417(var3[2][0]);
                if (var8 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_812, var8.method_573(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_149(ShaderElement.field_120.id)!, var5);
                }
            }
            const var9_2 = 1 - (var3[0][1] + var3[1][1] + var3[2][1]);
            gl.uniform4f(var4_2.method_149(ShaderElement.uColourRemapWeightings.id)!, var9_2, var3[0][1], var3[1][1], var3[2][1]);
            var4.bindOnscreenFramebuffer(arg1);
            const var10 = var4.getCanvasWidth();
            const var11 = var4.getCanvasHeight();
            var4.method_572(0, 0, var10, var11);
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
                var4_2.method_149(ShaderElement.field_63.id)!,
                false,
                var12
            );
            gl.vertexAttribPointer(var4_2.method_151(ShaderElement.field_182.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_151(ShaderElement.field_189.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_570();
        };
    }
}
