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

// 831 obf: bootstrap.bh.a
// 831 obf: bootstrap.bh
export class BloomEffect extends Effect {
    // 831 obf: bootstrap._pwa
    readonly method_485: (arg0: number) => void;

    // 831 obf: bootstrap._pwc
    readonly method_486: (arg0?: unknown) => boolean;

    // 831 obf: bootstrap._pwe
    readonly method_487: (arg0: boolean) => void;

    // 831 obf: bootstrap._pwg
    readonly method_488: (arg0?: unknown) => number[];

    // 831 obf: bootstrap._pwi
    readonly method_489: (arg0: number[]) => void;

    // 831 obf: bootstrap._pwk
    readonly method_490: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._pwm
    readonly method_491: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._pwn
    readonly method_492: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._pwo
    readonly method_493: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._pwq
    readonly method_494: (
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
    readonly method_481: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 831 obf: bootstrap.bh.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('694 ');
        }

        let method_7554: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epq
                field_1100: number[];
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7555: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epq
                field_1100: number[];
            },
            arg1: number
        ) => boolean;
        let method_7557: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7558: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7559: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7560: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]) => void;

        let var8: typeof RT7Core;
        let var9 = 0;
        super({ field_934: EffectId.field_648 });
        var8 = arg0.field_936;

        const var10 = [1, 1, 1];
        const var11 = {
            field_1014: var10,
            field_1099: -1,
            field_1098: var10,
            field_1101: -1,
            field_1100: var10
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
        let var15: number = BloomQuality.field_1104;
        let var16 = false;
        let var17: Framebuffer | null = null;
        let var18: Framebuffer | null = null;
        let var19: Framebuffer | null = null;
        let var20: Framebuffer | null = null;
        let var21 = false;
        this.method_485 = (arg0: number): void => {
            var21 = true;
            var15 = arg0;
        };

        this.method_486 = (arg0?: unknown): boolean => {
            return var16;
        };

        this.method_487 = (arg0: boolean): void => {
            var21 = true;
            var16 = arg0;
        };

        this.method_488 = (arg0?: unknown) => {
            return var12[4];
        };

        this.method_489 = (arg0: number[]): void => {
            var21 = true;
            var12[4] = arg0;
        };
        let var22: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var23 = null;
        let var24: ScreenQuad | undefined = undefined;
        let var25: ScreenQuad | undefined = undefined;
        this.method_490 = () => {
            if (var17 !== null) {
                return var17.method_451();
            } else {
                return null;
            }
        };

        this.method_491 = () => {
            if (var18 !== null) {
                return var18.method_451();
            } else {
                return null;
            }
        };

        this.method_492 = () => {
            if (var19 !== null) {
                return var19.method_451();
            } else {
                return null;
            }
        };

        this.method_493 = () => {
            if (var20 !== null) {
                return var20.method_451();
            } else {
                return null;
            }
        };

        this.method_494 = (arg0, arg1: number): void => {
            method_7554(var11, arg0.slice(0), arg1);
        };

        method_7554 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_1014 = arg1;
                arg0.field_1101 = -1;
                arg0.field_1099 = -1;
                arg0.field_1098 = arg1;
                arg0.field_1100 = arg1;
            } else {
                arg0.field_1098 = arg0.field_1014.slice(0);
                arg0.field_1099 = var9;
                arg0.field_1100 = arg1;
                arg0.field_1101 = var9 + arg2;
            }
        };

        this.method_434 = (arg0: number): void => {
            var9 = arg0;
            method_7555(var11, var9);
        };

        method_7555 = (arg0, arg1: number) => {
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
            var13 = var14 = -1;
            if (var17 !== null) {
                var17.method_418();
                var17 = null;
            }
            if (var18 !== null) {
                var18.method_418();
                var18 = null;
            }
            if (var19 !== null) {
                var19.method_418();
                var19 = null;
            }
            if (var20 !== null) {
                var20.method_418();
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

        this.method_363 = (): void => {};

        const method_7556 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = arg0;
            const var2 = arg1;
            const var3 = arg2;
            const var4 = var13 !== var1 || var14 !== var2;
            if (var4 || var21) {
                this.method_349();
                var13 = var1;
                var14 = var2;
                var21 = false;
                let var5: number[] | undefined = undefined;
                if (var16) {
                    var5 = var12[4];
                } else if (var15 === BloomQuality.LOW) {
                    var5 = var12[0];
                } else if (var15 === BloomQuality.field_891) {
                    var5 = var12[1];
                } else if (var15 === BloomQuality.HIGH) {
                    var5 = var12[2];
                } else if (var15 === BloomQuality.field_1104) {
                    var5 = var12[3];
                }

                var17 = var8.method_450(var13 * var5![0], var14 * var5![0], false, false, true);
                var17.method_417();
                if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                    var18 = var8.method_450(var13 * var5![1], var14 * var5![1], false, false, false);
                    var18.method_417();
                }
                var19 = var8.method_450(var13 * var5![2], var14 * var5![2], false, false, false);
                var19.method_417();
                var20 = var8.method_450(var13 * var5![3], var14 * var5![3], false, false, false);
                var20.method_417();
                var22 = mat4.ortho(0, var13, 0, var14, 0.1, 5e3, var22);
                if (var24 === undefined) {
                    var24 = new ScreenQuad(var8);
                }
                var24.set(0, 0, var13, var14);
            }
        };

        this.method_481 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7556(var1, var2);
            var8.method_478();
            method_7557(arg0, var17);
            let var3_2: Framebuffer | null;
            if (var15 === BloomQuality.LOW || var15 === BloomQuality.HIGH) {
                method_7558(var17!.method_451()!, var18, 1 / var17!.method_451()!.getWidth(), 1 / var17!.method_451()!.getHeight());
                var3_2 = var18;
            } else {
                var3_2 = var17;
            }
            method_7559(var3_2!.method_451()!, var19, 1 / var3_2!.method_451()!.getWidth(), 0);
            method_7559(var19!.method_451()!, var20, 0, 1 / var19!.method_451()!.getWidth());
            method_7560(var20!.method_451()!, arg0, arg1, arg2, arg3);
            var8.method_479();
        };

        method_7557 = (arg0: Texture2D, arg1: Framebuffer | null): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_985.id, undefined);
            ShaderManager.method_431(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            gl.uniform1f(var1.method_410(ShaderElement.field_757.id)!, var11.field_1014[0]);
            (method_7561 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7561)(var1, arg1, var22);
            var8.method_484();
        };

        method_7558 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_987.id, undefined);
            ShaderManager.method_431(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            gl.uniform2f(var1.method_410(ShaderElement.field_758.id)!, arg2, arg3);
            (method_7561 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7561)(var1, arg1, var22);
            var8.method_484();
        };

        method_7559 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            let var1: {
                // 831 obf: bootstrap._upo
                method_410: (arg0: number) => WebGLUniformLocation | null;
            };
            if (var15 === BloomQuality.HIGH || var15 === BloomQuality.field_1104) {
                var1 = ShaderManager.method_394(ShaderType.field_984.id, undefined) as {
                    // 831 obf: bootstrap._upo
                    method_410: (arg0: number) => WebGLUniformLocation | null;
                };
            } else {
                var1 = ShaderManager.method_394(ShaderType.field_983.id, undefined) as {
                    // 831 obf: bootstrap._upo
                    method_410: (arg0: number) => WebGLUniformLocation | null;
                };
            }
            (ShaderManager.method_431 as ((arg0: typeof var1, arg1: boolean) => void) & typeof ShaderManager.method_431)(var1, true);
            const gl = var8.gl!;
            const var2 = var8.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id), var2);
            gl.uniform2f(var1.method_410(ShaderElement.field_758.id), arg2, arg3);
            (method_7561 as ((arg0: typeof var1, arg1_2: typeof arg1, arg2: typeof var22) => void) & typeof method_7561)(var1, arg1, var22);
            var8.method_484();
        };

        method_7560 = (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null, arg3?: number[], arg4?: number[]): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_986.id, undefined);
            ShaderManager.method_431(var1, true);
            const gl = var8.gl!;
            let var2 = var8.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            var2 = var8.bindTexture(TextureUnits.field_1040, arg1.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_756.id)!, var2);
            gl.uniform1f(var1.method_410(ShaderElement.field_759.id)!, var11.field_1014[1]);
            gl.uniform1f(var1.method_410(ShaderElement.field_760.id)!, var11.field_1014[2]);
            (
                method_7561 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var22, arg3_2: typeof arg3, arg4_2: typeof arg4) => void) &
                    typeof method_7561
            )(var1, arg2, var22, arg3, arg4);
            var8.method_484();
        };

        const method_7561 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var8.bindOnscreenFramebuffer(arg1);
            const var1 = var8.getCanvasWidth();
            const var2 = var8.getCanvasHeight();
            var8.method_452(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_410(ShaderElement.field_708.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
