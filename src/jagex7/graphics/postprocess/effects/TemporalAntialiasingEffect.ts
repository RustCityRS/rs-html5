import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 780 obf: bootstrap.dm.a
// 780 obf: bootstrap.dm
export class TemporalAntialiasingEffect extends Effect {
    // 780 obf: bootstrap._ksf
    readonly method_580: (arg0: boolean) => void;

    // 780 obf: bootstrap._ksh
    readonly method_581: (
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
    readonly method_505: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]) => void;

    // 780 obf: bootstrap.dm.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: typeof RT7Core;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('1036 ');
        }

        let method_7384: (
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
        let method_7385: (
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
        let method_7387: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_397: EffectId.field_394 });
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
        let var15: Texture2D | null = null;
        let var16 = true;
        this.method_580 = (arg0: boolean): void => {
            var16 = arg0;
        };

        this.method_581 = (arg0, arg1: number): void => {
            method_7384(var8, arg0.slice(0), arg1);
        };

        method_7384 = (arg0, arg1: number[], arg2: number): void => {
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
            method_7385(var8, var6);
        };

        method_7385 = (arg0, arg1: number) => {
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
            if (var15 !== null) {
                var15.method_582();
                var15 = null;
            }
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_264 = (): void => {};

        const method_7386 = (arg0: number, arg1: number): void => {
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

        this.method_505 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            let var3_2: number;
            let var4: number;
            if (arg1 !== null) {
                var3_2 = var1;
                var4 = var2;
            } else {
                var3_2 = arg3[2];
                var4 = arg3[3];
            }
            method_7386(var1, var2);
            var5.method_569();
            const var5_2 = ShaderManager.method_555(ShaderType.field_394.id, undefined);
            ShaderManager.method_564(var5_2, true);
            const gl = var5.gl!;
            const var6 = var5.bindTexture(TextureUnits.field_808, arg0.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_149(ShaderElement.field_110.id)!, var6);
            if (var15 === null) {
                var15 = arg0;
                var15.method_574();
            }
            const var7 = var5.bindTexture(TextureUnits.field_809, var15.method_573(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_149(ShaderElement.field_111.id)!, var7);
            if (var15 !== null) {
                var15.method_582();
            }
            var15 = arg0;
            if (var15 !== null) {
                var15.method_574();
            }
            gl.uniform2f(var5_2.method_149(ShaderElement.field_176.id)!, var1, var2);
            gl.uniform2f(var5_2.method_149(ShaderElement.field_177.id)!, var3_2, var4);
            gl.uniform1f(var5_2.method_149(ShaderElement.field_178.id)!, var16 ? 1 : -1);
            let var8 = 0.35;
            if (!var16) {
                var8 = 1 - var8;
            }
            gl.uniform1f(var5_2.method_149(ShaderElement.field_179.id)!, var8);
            (
                method_7387 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7387
            )(var5_2, arg1, var12, arg2, arg3);
            var5.method_571();
            var5.method_570();
        };

        method_7387 = (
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
