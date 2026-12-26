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

// 822 obf: bootstrap.bfl.a
// 822 obf: bootstrap.bfl
export class ColourCorrectionEffect extends Effect {
    // 822 obf: bootstrap._epj
    readonly method_495: (arg0: number[], arg1: number[], arg2: number) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._epp
    override readonly method_280: () => boolean;

    // 822 obf: bootstrap._dqx
    readonly method_330: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 822 obf: bootstrap.bfl.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: typeof RT7Core;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
    }) {
        if (arg0.field_236 === undefined || arg0.js5ResourceProvider == undefined) {
            throw new Error('874 ');
        }

        let method_7624: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[][];
                // 822 obf: bootstrap._epd
                field_599: number[][];
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: number[][];
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: number[][],
            arg2: number
        ) => void;
        let method_7626: (
            arg0: {
                // 822 obf: bootstrap._epa
                field_494: number[][];
                // 822 obf: bootstrap._epd
                field_599: number[][];
                // 822 obf: bootstrap._epc
                field_509: number;
                // 822 obf: bootstrap._epf
                field_600: number[][];
                // 822 obf: bootstrap._epe
                field_510: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5: {
            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        };
        let var6 = 0;
        super({ field_477: EffectId.field_388 });
        var4 = arg0.field_236;
        var5 = arg0.js5ResourceProvider;

        const var7 = new LRUCache<Texture2D>({
            cacheSize: 12,

            // 822 obf: bootstrap.bfl._qd
            method_484(arg0: Texture2D): void {
                arg0.method_155();
            },

            // 822 obf: bootstrap.bfl._qe
            method_483(arg0: Texture2D): void {
                arg0.method_156();
            }
        });
        const var8 = [
            [-1, 0],
            [-1, 0],
            [-1, 0]
        ];
        const var9 = {
            field_494: var8,
            field_509: -1,
            field_599: var8,
            field_510: -1,
            field_600: var8
        };
        let var10 = true;
        let var11 = true;
        let var12 = -1;
        let var13 = -1;
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        this.method_495 = (arg0: number[], arg1: number[], arg2: number): void => {
            method_7624(
                var9,
                [
                    [arg0[0], arg1[0]],
                    [arg0[1], arg1[1]],
                    [arg0[2], arg1[2]]
                ],
                arg2
            );
        };

        method_7624 = (arg0, arg1: number[][], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_494 = arg1;
            } else if (method_7625(arg0.field_494, arg1)) {
                arg2 = 0;
            } else {
                arg0.field_599 = arg0.field_494.slice(0);
                arg0.field_509 = var6;
                arg0.field_600 = arg1;
                arg0.field_510 = var6 + arg2;
                var10 = method_7625(arg0.field_599, var8);
                var11 = method_7625(arg0.field_600, var8);
            }
        };

        const method_7625 = (arg0: number[][], arg1: number[][]): boolean =>
            !(
                arg0[0][0] !== arg1[0][0] ||
                arg0[0][1] !== arg1[0][1] ||
                arg0[1][0] !== arg1[1][0] ||
                arg0[1][1] !== arg1[1][1] ||
                arg0[2][0] !== arg1[2][0] ||
                arg0[2][1] !== arg1[2][1]
            );

        this.method_196 = (arg0: number): void => {
            var6 = arg0;
            method_7626(var9, var6);
            var7.method_486(100);
        };

        method_7626 = (arg0, arg1: number) => {
            if (arg0.field_510 >= arg1) {
                let var1 = (arg1 - arg0.field_509) / (arg0.field_510 - arg0.field_509);
                if (var11) {
                    var1 = 1 - var1;
                    arg0.field_494 = arg0.field_599;
                    arg0.field_494[0][1] *= var1;
                    arg0.field_494[1][1] *= var1;
                    arg0.field_494[2][1] *= var1;
                } else if (var10) {
                    arg0.field_494 = arg0.field_600;
                    arg0.field_494[0][1] *= var1;
                    arg0.field_494[1][1] *= var1;
                    arg0.field_494[2][1] *= var1;
                } else {
                    const var2 = 1 - var1;
                    const var3 = new Array<number[]>(0);
                    for (let var4 = 0; var4 < 3; var4++) {
                        if (arg0.field_599[var4][0] > -1) {
                            var3[var3.length] = [arg0.field_599[var4][0], arg0.field_599[var4][1] * var2];
                        }
                    }
                    for (let var5 = 0; var5 < 3; var5++) {
                        if (+arg0.field_600[var5 * 2] > -1) {
                            const var6 = arg0.field_600[var5][1] * var1;
                            for (let var7 = 0; var7 < 3; var7++) {
                                if (var3[var7][0] === arg0.field_600[var5][0]) {
                                    var3[var7][1] += var6;
                                    break;
                                } else if (var7 === 2) {
                                    var3[var3.length] = [arg0.field_600[var5][0], var6];
                                }
                            }
                        }
                    }
                    let var8 = 0;
                    if (var3.length < 4) {
                        for (let var9 = 0; var9 < var3.length; var9++) {
                            arg0.field_494[var9] = var3[var9];
                            var8++;
                        }
                        for (let var10_2 = var8; var10_2 < 3; var10_2++) {
                            arg0.field_494[var10_2][0] = -1;
                            arg0.field_494[var10_2][1] = 0;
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
                        const var15 = (globalThis as typeof globalThis & { field_612: number }).field_612 / +var13;
                        for (let var16 = 0; var16 < 3; var16++) {
                            arg0.field_494[var16][0] = var3[var16][0];
                            arg0.field_494[var16][1] = var3[var16][0] * var15;
                        }
                    }
                }

                return true;
            } else {
                return false;
            }
        };

        this.method_277 = (): void => {};

        this.method_278 = (): void => {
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

        this.method_292 = (): void => {};

        this.method_280 = (): boolean => {
            const var1 = var9.field_494;
            if (var1[0][0] !== -1 || var1[1][0] !== -1 || var1[2][0] !== -1) {
                return false;
            }
            if (var1[0][1] !== 0 || var1[1][1] !== 0 || var1[2][1] !== 0) {
                return false;
            }
            return true;
        };

        const method_7627 = (arg0: number, arg1: number): void => {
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

        const method_7628 = (arg0: number) => {
            if (arg0 === -1) {
                return null;
            }
            const var1 = var7.find(arg0);
            if (var1 !== null) {
                return var1;
            }
            let var2 = var5.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_191, Priority.HIGH);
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
            var4_2.method_169();
            var7.put(var4_2, 1, arg0);
            return var4_2;
        };

        this.method_330 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7627(var1, var2);
            var4.method_381();
            const var3 = var9.field_494;
            let var4_2: GLProgram | null = null;
            if (var3[2][0] > -1) {
                var4_2 = ShaderManager.getShader(ShaderType.field_473.id, undefined);
            } else if (var3[1][0] > -1) {
                var4_2 = ShaderManager.getShader(ShaderType.field_472.id, undefined);
            } else {
                var4_2 = ShaderManager.getShader(ShaderType.field_471.id, undefined);
            }

            ShaderManager.method_324(var4_2, true);
            const gl = var4.gl!;
            let var5 = var4.bindTexture(TextureUnits.field_225, arg0.method_165(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_310(ShaderElement.field_290.id)!, var5);
            if (var3[0][0] > -1) {
                const var6: Texture2D | null = method_7628(var3[0][0]);
                if (var6 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_227, var6.method_165(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_310(ShaderElement.field_298.id)!, var5);
                }
            }
            if (var3[1][0] > -1) {
                const var7: Texture2D | null = method_7628(var3[1][0]);
                if (var7 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_228, var7.method_165(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_310(ShaderElement.field_299.id)!, var5);
                }
            }
            if (var3[2][0] > -1) {
                const var8: Texture2D | null = method_7628(var3[2][0]);
                if (var8 !== null) {
                    var5 = var4.bindTexture(TextureUnits.field_229, var8.method_165(), gl.TEXTURE_2D);
                    gl.uniform1i(var4_2.method_310(ShaderElement.field_300.id)!, var5);
                }
            }
            const var9_2 = 1 - (var3[0][1] + var3[1][1] + var3[2][1]);
            gl.uniform4f(var4_2.method_310(ShaderElement.uColourRemapWeightings.id)!, var9_2, var3[0][1], var3[1][1], var3[2][1]);
            var4.bindOnscreenFramebuffer(arg1);
            const var10 = var4.getCanvasWidth();
            const var11 = var4.getCanvasHeight();
            var4.method_380(0, 0, var10, var11);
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
                var4_2.method_310(ShaderElement.field_243.id)!,
                false,
                var12
            );
            gl.vertexAttribPointer(var4_2.method_312(ShaderElement.field_362.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_312(ShaderElement.field_369.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_382();
        };
    }
}
