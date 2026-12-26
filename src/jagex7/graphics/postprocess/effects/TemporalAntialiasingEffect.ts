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

// 831 obf: bootstrap.bca.a
// 831 obf: bootstrap.bca
export class TemporalAntialiasingEffect extends Effect {
    // 831 obf: bootstrap._lgf
    readonly method_517: (arg0: boolean) => void;

    // 831 obf: bootstrap._lgg
    readonly method_518: (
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

    // 831 obf: bootstrap._dqv
    readonly method_481: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]) => void;

    // 831 obf: bootstrap.bca.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('422 ');
        }

        let method_7573: (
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
        let method_7574: (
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
        let method_7576: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_934: EffectId.field_655 });
        var5 = arg0.field_936;

        const var7 = [1];
        const var8 = {
            field_1014: var7,
            field_1099: -1,
            field_1098: var7,
            field_1101: -1,
            field_1100: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        let var15: Texture2D | null = null;
        let var16 = true;
        this.method_517 = (arg0: boolean): void => {
            var16 = arg0;
        };

        this.method_518 = (arg0, arg1: number): void => {
            method_7573(var8, arg0.slice(0), arg1);
        };

        method_7573 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_1014 = arg1;
            } else {
                arg0.field_1098 = arg0.field_1014.slice(0);
                arg0.field_1099 = var6;
                arg0.field_1100 = arg1;
                arg0.field_1101 = var6 + arg2;
            }
        };

        this.method_434 = (arg0: number): void => {
            var6 = arg0;
            method_7574(var8, var6);
        };

        method_7574 = (arg0, arg1: number) => {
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
            var9 = var10 = -1;
            if (var15 !== null) {
                var15.method_418();
                var15 = null;
            }
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_363 = (): void => {};

        const method_7575 = (arg0: number, arg1: number): void => {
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

        this.method_481 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]): void => {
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
            method_7575(var1, var2);
            var5.method_478();
            const var5_2 = ShaderManager.method_394(ShaderType.field_655.id, undefined);
            ShaderManager.method_431(var5_2, true);
            const gl = var5.gl!;
            const var6 = var5.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_410(ShaderElement.field_755.id)!, var6);
            if (var15 === null) {
                var15 = arg0;
                var15.method_417();
            }
            const var7 = var5.bindTexture(TextureUnits.field_1040, var15.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_410(ShaderElement.field_756.id)!, var7);
            if (var15 !== null) {
                var15.method_418();
            }
            var15 = arg0;
            if (var15 !== null) {
                var15.method_417();
            }
            gl.uniform2f(var5_2.method_410(ShaderElement.field_821.id)!, var1, var2);
            gl.uniform2f(var5_2.method_410(ShaderElement.field_822.id)!, var3_2, var4);
            gl.uniform1f(var5_2.method_410(ShaderElement.field_823.id)!, var16 ? 1 : -1);
            let var8 = 0.35;
            if (!var16) {
                var8 = 1 - var8;
            }
            gl.uniform1f(var5_2.method_410(ShaderElement.field_824.id)!, var8);
            (
                method_7576 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7576
            )(var5_2, arg1, var12, arg2, arg3);
            var5.method_484();
            var5.method_479();
        };

        method_7576 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_452(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_410(ShaderElement.field_708.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
