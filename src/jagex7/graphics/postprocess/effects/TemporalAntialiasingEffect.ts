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

// 783 obf: bootstrap.gp.a
// 783 obf: bootstrap.gp
export class TemporalAntialiasingEffect extends Effect {
    // 783 obf: bootstrap._kru
    readonly method_923: (arg0: boolean) => void;

    // 783 obf: bootstrap._krv
    readonly method_924: (
        arg0: {
            // 783 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 783 obf: bootstrap._rq
    readonly method_698: (arg0: number) => void;

    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._dod
    readonly method_393: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]) => void;

    // 783 obf: bootstrap.gp.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: typeof RT7Core;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1313 ');
        }

        let method_7462: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: number[];
                // 783 obf: bootstrap._ejw
                field_964: number[];
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejz
                field_965: number[];
                // 783 obf: bootstrap._ejx
                field_962: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7463: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: number[];
                // 783 obf: bootstrap._ejw
                field_964: number[];
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejz
                field_965: number[];
                // 783 obf: bootstrap._ejx
                field_962: number;
            },
            arg1: number
        ) => boolean;
        let method_7465: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_916: EffectId.field_379 });
        var5 = arg0.field_159;

        const var7 = [1];
        const var8 = {
            field_841: var7,
            field_963: -1,
            field_964: var7,
            field_962: -1,
            field_965: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        let var15: Texture2D | null = null;
        let var16 = true;
        this.method_923 = (arg0: boolean): void => {
            var16 = arg0;
        };

        this.method_924 = (arg0, arg1: number): void => {
            method_7462(var8, arg0.slice(0), arg1);
        };

        method_7462 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_841 = arg1;
            } else {
                arg0.field_964 = arg0.field_841.slice(0);
                arg0.field_963 = var6;
                arg0.field_965 = arg1;
                arg0.field_962 = var6 + arg2;
            }
        };

        this.method_698 = (arg0: number): void => {
            var6 = arg0;
            method_7463(var8, var6);
        };

        method_7463 = (arg0, arg1: number) => {
            if (arg0.field_962 >= arg1) {
                const var1 = (arg1 - arg0.field_963) / (arg0.field_962 - arg0.field_963);
                for (let var2 = 0; var2 < arg0.field_964.length; var2++) {
                    arg0.field_841[var2] = arg0.field_964[var2] + var1 * (arg0.field_965[var2] - arg0.field_964[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_699 = (): void => {};

        this.method_700 = (): void => {
            var9 = var10 = -1;
            if (var15 !== null) {
                var15.method_66();
                var15 = null;
            }
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_722 = (): void => {};

        const method_7464 = (arg0: number, arg1: number): void => {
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

        this.method_393 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number[], arg3: number[]): void => {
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
            method_7464(var1, var2);
            var5.method_711();
            const var5_2 = ShaderManager.method_682(ShaderType.field_379.id, undefined);
            ShaderManager.method_695(var5_2, true);
            const gl = var5.gl!;
            const var6 = var5.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_658(ShaderElement.field_276.id)!, var6);
            if (var15 === null) {
                var15 = arg0;
                var15.method_65();
            }
            const var7 = var5.bindTexture(TextureUnits.field_153, var15.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var5_2.method_658(ShaderElement.field_277.id)!, var7);
            if (var15 !== null) {
                var15.method_66();
            }
            var15 = arg0;
            if (var15 !== null) {
                var15.method_65();
            }
            gl.uniform2f(var5_2.method_658(ShaderElement.field_342.id)!, var1, var2);
            gl.uniform2f(var5_2.method_658(ShaderElement.field_343.id)!, var3_2, var4);
            gl.uniform1f(var5_2.method_658(ShaderElement.field_344.id)!, var16 ? 1 : -1);
            let var8 = 0.35;
            if (!var16) {
                var8 = 1 - var8;
            }
            gl.uniform1f(var5_2.method_658(ShaderElement.field_345.id)!, var8);
            (
                method_7465 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7465
            )(var5_2, arg1, var12, arg2, arg3);
            var5.method_713();
            var5.method_712();
        };

        method_7465 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_710(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_658(ShaderElement.field_229.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
