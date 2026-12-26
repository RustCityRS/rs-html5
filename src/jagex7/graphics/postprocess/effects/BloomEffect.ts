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
import { BloomQuality } from './BloomQuality';

// 783 obf: bootstrap.gg.a
// 783 obf: bootstrap.gg
export class BloomEffect extends Effect {
    // 783 obf: bootstrap._ozl
    readonly method_759: (arg0: number) => void;

    // 783 obf: bootstrap._ozm
    readonly method_760: (arg0?: unknown) => boolean;

    // 783 obf: bootstrap._ozo
    readonly method_761: (arg0: boolean) => void;

    // 783 obf: bootstrap._ozp
    readonly method_762: (arg0?: unknown) => number[];

    // 783 obf: bootstrap._ozq
    readonly method_763: (arg0: number[]) => void;

    // 783 obf: bootstrap._ozs
    readonly method_764: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._ozu
    readonly method_765: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._ozw
    readonly method_766: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._ozx
    readonly method_767: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._ozy
    readonly method_768: (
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
    readonly method_393: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 783 obf: bootstrap.gg.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: typeof RT7Core;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1581 ');
        }

        let method_7427: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: number[];
                // 783 obf: bootstrap._ejx
                field_962: number;
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejw
                field_964: number[];
                // 783 obf: bootstrap._ejz
                field_965: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7428: (
            arg0: {
                // 783 obf: bootstrap._eju
                field_841: number[];
                // 783 obf: bootstrap._ejx
                field_962: number;
                // 783 obf: bootstrap._ejv
                field_963: number;
                // 783 obf: bootstrap._ejw
                field_964: number[];
                // 783 obf: bootstrap._ejz
                field_965: number[];
            },
            arg1: number
        ) => boolean;
        let method_7430: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7431: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7432: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7433: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_916: EffectId.field_372 });
        var8 = arg0.field_159;

        const var10 = [1, 1, 1];
        const var11 = {
            field_841: var10,
            field_963: -1,
            field_964: var10,
            field_962: -1,
            field_965: var10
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
        let var15: number = BloomQuality.field_961;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_759 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_760 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_761 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_762 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_763 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_764 = () => {
            if (var17 !== null) {
                return var17.method_718();
            } else {
                return null;
            }
        };

        this.method_765 = () => {
            if (var18 !== null) {
                return var18.method_718();
            } else {
                return null;
            }
        };

        this.method_766 = () => {
            if (var19 !== null) {
                return var19.method_718();
            } else {
                return null;
            }
        };

        this.method_767 = () => {
            if (var20 !== null) {
                return var20.method_718();
            } else {
                return null;
            }
        };

        this.method_768 = (arg0, arg1: number): void => {
            method_7427(var11, arg0.slice(0), arg1);
        };

        method_7427 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_841 = arg1;
                arg0.field_962 = -1;
                arg0.field_963 = -1;
                arg0.field_964 = arg1;
                arg0.field_965 = arg1;
            } else {
                arg0.field_964 = arg0.field_841.slice(0);
                arg0.field_963 = var9;
                arg0.field_965 = arg1;
                arg0.field_962 = var9 + arg2;
            }
        };

        this.method_698 = (arg0: number): void => {
            var9 = arg0;
            method_7428(var11, var9);
        };

        method_7428 = (arg0, arg1: number) => {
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
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_66();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_66();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_66();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_66();
                var20 = null;
            }
            if (var24 !== undefined) {
                var24.releaseResources();
                var24 = undefined;
            }
            if (var25 !== undefined) {
                var25.releaseResources();
                var25 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_722 = (): void => {};

        const method_7429 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_700();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_960) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_961) {
                    var5 = var12[3];
                }

                var17 = var8.method_709(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_65();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_709(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_65();
                }
                var19 = var8.method_709(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_65();
                var20 = var8.method_709(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_65();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_393 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7429(var1, var2);
            var8.method_711();
            method_7430(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7431(var17!.method_718()!, var18, 1 / var17!.method_718()!.getWidth(), 1 / var17!.method_718()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7432(var3_2!.method_718()!, var19, 1 / var3_2!.method_718()!.getWidth(), 0);
            method_7432(var19!.method_718()!, var20, 0, 1 / var19!.method_718()!.getWidth());
            method_7433(var20!.method_718()!, arg0, arg1, arg2, arg3);
            var8.method_712();
        };

        method_7430 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_890.id, undefined);
            ShaderManager.method_695(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            gl.uniform1f(var1.method_658(ShaderElement.field_278.id)!, var11.field_841[0]);
            (method_7434 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7434)(var1, arg1, var22);
            var8.method_713();
        };

        method_7431 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_892.id, undefined);
            ShaderManager.method_695(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            gl.uniform2f(var1.method_658(ShaderElement.field_279.id)!, arg2, arg3);
            (method_7434 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7434)(var1, arg1, var22);
            var8.method_713();
        };

        method_7432 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 783 obf: bootstrap._tfq
                method_658: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_961) {
                var1 = ShaderManager.method_682(ShaderType.field_889.id, undefined) as {
                    // 783 obf: bootstrap._tfq
                    method_658: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.method_682(ShaderType.field_888.id, undefined) as {
                    // 783 obf: bootstrap._tfq
                    method_658: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_695 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_695)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id), var2);
            gl.uniform2f(var1.method_658(ShaderElement.field_279.id), arg2, arg3);
            (method_7434 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7434)(var1, arg1, var22);
            var8.method_713();
        };

        method_7433 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_891.id, undefined);
            ShaderManager.method_695(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_153, arg1.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_277.id)!, var2);
            gl.uniform1f(var1.method_658(ShaderElement.field_280.id)!, var11.field_841[1]);
            gl.uniform1f(var1.method_658(ShaderElement.field_281.id)!, var11.field_841[2]);
            (
                method_7434 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7434
            )(var1, arg2, var22, arg3, arg4);
            var8.method_713();
        };

        const method_7434 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_710(0, 0, var1, var2);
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
                    var25.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var25.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var23);
            } else {
                var24!.bind();
            }
            var8.setBlendState(false);
            const gl = var8.gl!;
            gl.uniformMatrix4fv(arg0.method_658(ShaderElement.field_229.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
