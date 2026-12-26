import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { FXAAQuality } from './FXAAQuality';

// 780 obf: bootstrap.bha.a
// 780 obf: bootstrap.bha
export class FXAAEffect extends Effect {
    // 780 obf: bootstrap._edz
    readonly method_665: (arg0: number) => void;

    // 780 obf: bootstrap._tvw
    readonly method_678: (
        arg0: {
            // 780 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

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

    // 780 obf: bootstrap._dpb
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 780 obf: bootstrap.bha.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('1432 ');
        }

        let method_7396: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7397: (
            arg0: {
                // 780 obf: bootstrap._ekl
                field_279: number[];
                // 780 obf: bootstrap._eko
                field_820: number[];
                // 780 obf: bootstrap._ekn
                field_821: number;
                // 780 obf: bootstrap._eks
                field_822: number[];
                // 780 obf: bootstrap._ekq
                field_823: number;
            },
            arg1: number
        ) => boolean;
        let method_7399: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_397: EffectId.FXAA });
        var5 = arg0.field_266;

        const var7 = [1];
        const var8 = {
            field_279: var7,
            field_821: -1,
            field_820: var7,
            field_823: -1,
            field_822: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        const var15 = new EffectList();
        let var16: number = FXAAQuality.LOW;
        this.method_665 = (arg0: number): void => {
            var16 = arg0;
            var15.method_179();
            const selector = var16;
            if (selector === FXAAQuality.LOW) {
            } else if (selector === FXAAQuality.field_538) {
                var15.enable(EffectType.field_314);
            } else if (selector === FXAAQuality.HIGH) {
                var15.enable(EffectType.field_315);
            } else if (selector === FXAAQuality.field_862) {
                var15.enable(EffectType.field_314);
                var15.enable(EffectType.field_315);
            }
        };

        this.method_678 = (arg0, arg1: number): void => {
            method_7396(var8, arg0.slice(0), arg1);
        };

        method_7396 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_279 = arg1;
            } else {
                arg0.field_820 = arg0.field_279.slice(0);
                arg0.field_821 = var6;
                arg0.field_822 = arg1;
                arg0.field_823 = var6 + arg2;
            }
        };

        this.method_567 = (arg0: number): void => {
            var6 = arg0;
            method_7397(var8, var6);
        };

        method_7397 = (arg0, arg1: number) => {
            if (arg0.field_823 >= arg1) {
                const var1 = (arg1 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
                for (let var2 = 0; var2 < arg0.field_820.length; var2++) {
                    arg0.field_279[var2] = arg0.field_820[var2] + var1 * (arg0.field_822[var2] - arg0.field_820[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
            var9 = var10 = -1;
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_264 = (): void => {};

        const method_7398 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var9 !== var1 || var10 !== var2) {
                var9 = var1;
                var10 = var2;
                var11[0] = 1 / var9;
                var11[1] = 1 / var10;
                var12 = mat4.ortho(0, var9, 0, var10, 0.1, 5e3, var12);
            }
        };

        this.method_505 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7398(var1, var2);
            var5.method_569();
            const var3_2 = ShaderManager.method_555(ShaderType.FXAA.id, var15);
            ShaderManager.method_564(var3_2, true);
            const gl = var5.gl!;
            const var4 = var5.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var3_2.method_149(ShaderElement.field_110.id)!, var4);
            gl.uniform2f(var3_2.method_149(ShaderElement.field_92.id)!, var11[0], var11[1]);
            gl.uniform1f(var3_2.method_149(ShaderElement.field_93.id)!, 0.75);
            gl.uniform1f(var3_2.method_149(ShaderElement.field_94.id)!, 0.166);
            gl.uniform1f(var3_2.method_149(ShaderElement.field_95.id)!, 0);
            (
                method_7399 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7399
            )(var3_2, arg1, var12, arg2, arg3);
            var5.method_571();
            var5.method_570();
        };

        method_7399 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_572(0, 0, var1, var2);
            if (var14 === undefined) {
                var14 = new ScreenQuad(var5);
            }
            if (arg4 !== undefined) {
                const var3 = var9;
                const var4 = var10;
                arg4[1] = var2 - (arg4[1] + arg4[3]);
                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7, var8);
                } else {
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var13);
            } else {
                var14.set(0, 0, var9, var10);
            }
            var5.setBlendState(false);
            var14.bind();
            const gl = var5.gl!;
            gl.uniformMatrix4fv(arg0.method_149(ShaderElement.field_63.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_182.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_189.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
