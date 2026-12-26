import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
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

// 855 obf: bootstrap.dg.a
// 855 obf: bootstrap.dg
export class WobbleEffect extends Effect {
    // 855 obf: bootstrap._dnl
    readonly method_504: () => number;

    // 855 obf: bootstrap._dnn
    readonly method_505: () => number;

    // 855 obf: bootstrap._dnp
    readonly method_506: () => Texture2D | null | undefined;

    // 855 obf: bootstrap._dnr
    readonly method_507: () => Framebuffer | null;

    // 855 obf: bootstrap._dnt
    readonly method_508: () => boolean;

    // 855 obf: bootstrap._dnu
    readonly method_439: () => unknown;

    // 855 obf: bootstrap._dnw
    readonly method_440: (arg0: unknown) => void;

    // 855 obf: bootstrap._rw
    readonly method_124: (arg0: number) => void;

    // 855 obf: bootstrap._dne
    override readonly method_376: (arg0?: unknown) => void;

    // 855 obf: bootstrap._dng
    override readonly method_378: (arg0?: unknown) => void;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._dnx
    readonly method_442: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 855 obf: bootstrap.dg.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: typeof RT7Core;
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('871 ');
        }

        let method_7597: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_662: EffectId.field_649 });
        var3 = arg0.field_129;

        let var5 = -1;
        let var6 = -1;
        this.method_504 = (): number => {
            return var5;
        };

        this.method_505 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_506 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.method_428();
        };

        this.method_507 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_508 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_439 = () => {
            return var13.isEnabled(EffectType.field_631);
        };

        this.method_440 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.field_631);
            } else {
                var13.disable(EffectType.field_631);
            }
        };

        this.method_124 = (arg0: number): void => {
            var4 = arg0;
        };

        const method_7596 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_372();
                var7 = var3.method_180(var5, var6, false, false, false);
                var7.method_90();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_376 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('872 ');
            }
            method_7596(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.method_203(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_378 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('873 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.method_371 = (): void => {};

        this.method_372 = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.method_91();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_441 = (): void => {
            var12 = false;
        };

        this.method_442 = function method_4261(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.method_429();
            method_7597(arg0, this.method_506()!, arg1);
            var3.method_430();
        };

        method_7597 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_649.id, var13);
            ShaderManager.method_425(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_104, arg0.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_105, arg1.method_101(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_407(ShaderElement.field_219.id)!, var3_2);
            gl.uniform1f(var1.method_407(ShaderElement.field_254.id)!, var4);
            (method_7598 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_7598)(var1, arg2, var8);
            var3.method_431();
        };

        const method_7598 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.method_203(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var11 === undefined) {
                    var11 = new ScreenQuad(var3);
                }
                const var3_2 = var5;
                const var4 = var6;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3_2 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3_2;
                    const var6_2 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3_2;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var11.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6_2, var7, var8);
                } else {
                    var11.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var11.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var9);
            } else {
                var10!.bind();
            }
            var3.setBlendState(false);
            const gl = var3.gl!;
            gl.uniformMatrix4fv(arg0.method_407(ShaderElement.field_171.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_290.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_297.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
