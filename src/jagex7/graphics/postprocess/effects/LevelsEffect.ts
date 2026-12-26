import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 831 obf: bootstrap.bps.a
// 831 obf: bootstrap.bps
export class LevelsEffect extends Effect {
    // 831 obf: bootstrap._xtm
    readonly method_563: (
        arg0: {
            // 831 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._eqb
    override readonly method_351: () => boolean;

    // 831 obf: bootstrap._dqv
    readonly method_481: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 831 obf: bootstrap.bps.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('939 ');
        }

        let method_7586: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7587: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_934: EffectId.field_649 });
        var4 = arg0.field_936;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_1014: var6,
            field_1099: -1,
            field_1098: var6,
            field_1101: -1,
            field_1100: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_563 = (arg0, arg1: number): void => {
            method_7586(var7, arg0.slice(0), arg1);
        };

        method_7586 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_1014 = arg1;
            } else {
                arg0.field_1098 = arg0.field_1014.slice(0);
                arg0.field_1099 = var5;
                arg0.field_1100 = arg1;
                arg0.field_1101 = var5 + arg2;
            }
        };

        this.method_434 = (arg0: number): void => {
            var5 = arg0;
            method_7587(var7, var5);
        };

        method_7587 = (arg0, arg1: number) => {
            if (arg0.field_1101 >= arg1) {
                const var1 = (arg1 - arg0.field_1099) / (arg0.field_1101 - arg0.field_1099);
                for (let var2 = 0; var2 < arg0.field_1098.length; var2++) {
                    arg0.field_1014[var2] = arg0.field_1098[var2] + var1 * (arg0.field_1100[var2] - arg0.field_1098[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            if (var12 !== undefined) {
                var12.releaseResources();
                var12 = undefined;
            }
            if (var13 !== undefined) {
                var13.releaseResources();
                var13 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_363 = (): void => {};

        this.method_351 = (): boolean => {
            const var1 = var7.field_1014;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_7588 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var8 !== var1 || var9 !== var2) {
                var8 = var1;
                var9 = var2;
                var10 = mat4.ortho(0, var8, 0, var9, 0.1, 5e3, var10);
                if (var12 === undefined) {
                    var12 = new ScreenQuad(var4);
                }
                var12.set(0, 0, var8, var9);
            } else if (var12 === undefined) {
                var12 = new ScreenQuad(var4);
                var12.set(0, 0, var8, var9);
            }
        };

        this.method_481 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7588(var1, var2);
            var4.method_478();
            const var3 = var7.field_1014;
            const var4_2 = ShaderManager.method_394(ShaderType.field_649.id, undefined);
            ShaderManager.method_431(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_410(ShaderElement.field_755.id)!, var5);
            gl.uniform1f(var4_2.method_410(ShaderElement.field_761.id)!, var3[0]);
            gl.uniform4f(var4_2.method_410(ShaderElement.field_762.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.method_452(0, 0, var6, var7_2);
            let var8 = var10;
            if (arg3 !== undefined) {
                if (var13 === undefined) {
                    var13 = new ScreenQuad(var4);
                }
                arg3[1] = var7_2 - (arg3[1] + arg3[3]);

                if (arg2 !== undefined && (arg2[0] !== 0 || arg2[1] !== 0 || arg2[2] !== var1 || arg2[3] !== var2)) {
                    arg2[1] = var2 - (arg2[1] + arg2[3]);
                    const var9 = arg2[0] / var1;
                    const var10_2 = arg2[1] / var2;
                    const var11_2 = (arg2[0] + arg2[2]) / var1;
                    const var12_2 = (arg2[1] + arg2[3]) / var2;
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3], var9, var10_2, var11_2, var12_2);
                } else {
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3]);
                }
                var13.bind();
                var8 = mat4.ortho(0, var6, 0, var7_2, 0.1, 5e3, var11);
            } else {
                var12!.bind();
            }
            var4.setBlendState(false);
            (gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var8) => void) & typeof gl.uniformMatrix4fv)(
                var4_2.method_410(ShaderElement.field_708.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_479();
        };
    }
}
