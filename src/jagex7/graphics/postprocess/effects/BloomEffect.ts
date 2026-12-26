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

// 789 obf: bootstrap.hn.a
// 789 obf: bootstrap.hn
export class BloomEffect extends Effect {
    // 789 obf: bootstrap._pgy
    readonly method_687: (arg0: number) => void;

    // 789 obf: bootstrap._pgz
    readonly method_688: (arg0?: unknown) => boolean;

    // 789 obf: bootstrap._pha
    readonly method_689: (arg0: boolean) => void;

    // 789 obf: bootstrap._phc
    readonly method_690: (arg0?: unknown) => number[];

    // 789 obf: bootstrap._phe
    readonly method_691: (arg0: number[]) => void;

    // 789 obf: bootstrap._phf
    readonly method_692: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._phh
    readonly method_693: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._phj
    readonly method_694: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._phk
    readonly method_695: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._phm
    readonly method_696: (
        arg0: {
            // 789 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._dpj
    readonly method_516: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 789 obf: bootstrap.hn.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: typeof RT7Core;
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('1121 ');
        }

        let method_7486: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: number[];
                // 789 obf: bootstrap._emi
                field_712: number;
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emh
                field_709: number[];
                // 789 obf: bootstrap._emk
                field_711: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7487: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: number[];
                // 789 obf: bootstrap._emi
                field_712: number;
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emh
                field_709: number[];
                // 789 obf: bootstrap._emk
                field_711: number[];
            },
            arg1: number
        ) => boolean;
        let method_7489: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7490: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7491: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7492: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_628: EffectId.field_544 });
        var8 = arg0.field_259;

        const var10 = [1, 1, 1];
        const var11 = {
            field_698: var10,
            field_710: -1,
            field_709: var10,
            field_712: -1,
            field_711: var10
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
        let var15: number = BloomQuality.field_731;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_687 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_688 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_689 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_690 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_691 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_692 = () => {
            if (var17 !== null) {
                return var17.method_518();
            } else {
                return null;
            }
        };

        this.method_693 = () => {
            if (var18 !== null) {
                return var18.method_518();
            } else {
                return null;
            }
        };

        this.method_694 = () => {
            if (var19 !== null) {
                return var19.method_518();
            } else {
                return null;
            }
        };

        this.method_695 = () => {
            if (var20 !== null) {
                return var20.method_518();
            } else {
                return null;
            }
        };

        this.method_696 = (arg0, arg1: number): void => {
            method_7486(var11, arg0.slice(0), arg1);
        };

        method_7486 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_698 = arg1;
                arg0.field_712 = -1;
                arg0.field_710 = -1;
                arg0.field_709 = arg1;
                arg0.field_711 = arg1;
            } else {
                arg0.field_709 = arg0.field_698.slice(0);
                arg0.field_710 = var9;
                arg0.field_711 = arg1;
                arg0.field_712 = var9 + arg2;
            }
        };

        this.method_142 = (arg0: number): void => {
            var9 = arg0;
            method_7487(var11, var9);
        };

        method_7487 = (arg0, arg1: number) => {
            if (arg0.field_712 >= arg1) {
                const var1 = (arg1 - arg0.field_710) / (arg0.field_712 - arg0.field_710);
                for (let var2 = 0; var2 < arg0.field_709.length; var2++) {
                    arg0.field_698[var2] = arg0.field_709[var2] + var1 * (arg0.field_711[var2] - arg0.field_709[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_451 = (): void => {};

        this.method_452 = (): void => {
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_167();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_167();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_167();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_167();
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

        this.method_515 = (): void => {};

        const method_7488 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_452();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_213) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_731) {
                    var5 = var12[3];
                }

                var17 = var8.method_188(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_166();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_188(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_166();
                }
                var19 = var8.method_188(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_166();
                var20 = var8.method_188(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_166();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_516 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7488(var1, var2);
            var8.method_510();
            method_7489(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7490(var17!.method_518()!, var18, 1 / var17!.method_518()!.getWidth(), 1 / var17!.method_518()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7491(var3_2!.method_518()!, var19, 1 / var3_2!.method_518()!.getWidth(), 0);
            method_7491(var19!.method_518()!, var20, 0, 1 / var19!.method_518()!.getWidth());
            method_7492(var20!.method_518()!, arg0, arg1, arg2, arg3);
            var8.method_512();
        };

        method_7489 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_672.id, undefined);
            ShaderManager.method_507(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            gl.uniform1f(var1.method_488(ShaderElement.field_389.id)!, var11.field_698[0]);
            (method_7493 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7493)(var1, arg1, var22);
            var8.method_511();
        };

        method_7490 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_674.id, undefined);
            ShaderManager.method_507(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            gl.uniform2f(var1.method_488(ShaderElement.field_390.id)!, arg2, arg3);
            (method_7493 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7493)(var1, arg1, var22);
            var8.method_511();
        };

        method_7491 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 789 obf: bootstrap._tqo
                method_488: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_731) {
                var1 = ShaderManager.getShader(ShaderType.field_671.id, undefined) as {
                    // 789 obf: bootstrap._tqo
                    method_488: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.getShader(ShaderType.field_670.id, undefined) as {
                    // 789 obf: bootstrap._tqo
                    method_488: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_507 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_507)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id), var2);
            gl.uniform2f(var1.method_488(ShaderElement.field_390.id), arg2, arg3);
            (method_7493 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7493)(var1, arg1, var22);
            var8.method_511();
        };

        method_7492 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_673.id, undefined);
            ShaderManager.method_507(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_253, arg1.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_388.id)!, var2);
            gl.uniform1f(var1.method_488(ShaderElement.field_391.id)!, var11.field_698[1]);
            gl.uniform1f(var1.method_488(ShaderElement.field_392.id)!, var11.field_698[2]);
            (
                method_7493 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7493
            )(var1, arg2, var22, arg3, arg4);
            var8.method_511();
        };

        const method_7493 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_248(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_488(ShaderElement.field_340.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_459.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_466.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
