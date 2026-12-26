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

// 789 obf: bootstrap.zm.a
// 789 obf: bootstrap.zm
export class DepthOfFieldEffect extends Effect {
    // 789 obf: bootstrap._hzb
    readonly method_672: () => number;

    // 789 obf: bootstrap._hzc
    readonly method_673: () => number;

    // 789 obf: bootstrap._hze
    readonly method_674: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._hzf
    readonly method_675: () => Framebuffer | null;

    // 789 obf: bootstrap._hzh
    readonly method_676: () => number;

    // 789 obf: bootstrap._hzi
    readonly method_677: (arg0: number) => void;

    // 789 obf: bootstrap._hzj
    readonly method_678: () => number;

    // 789 obf: bootstrap._hzl
    readonly method_679: (arg0: number) => void;

    // 789 obf: bootstrap._hzm
    readonly method_680: () => number;

    // 789 obf: bootstrap._hzn
    readonly method_681: (arg0: number) => void;

    // 789 obf: bootstrap._hzo
    readonly method_682: () => number;

    // 789 obf: bootstrap._hzp
    readonly method_683: (arg0: number) => void;

    // 789 obf: bootstrap._hzr
    readonly method_684: () => number;

    // 789 obf: bootstrap._hzt
    readonly method_685: (arg0: number) => void;

    // 789 obf: bootstrap._hzu
    readonly method_686: () => boolean;

    // 789 obf: bootstrap._dpf
    readonly method_663: () => unknown;

    // 789 obf: bootstrap._dph
    readonly method_664: (arg0: unknown) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap._dop
    override readonly method_456: (arg0: {
        // 789 obf: bootstrap._hzw
        field_758: unknown;
    }) => void;

    // 789 obf: bootstrap._dor
    override readonly method_458: (arg0?: unknown) => void;

    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._dpj
    readonly method_516: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 789 obf: bootstrap.zm.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: typeof RT7Core;
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('708 ');
        }

        let method_7483: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7484: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_628: EffectId.field_551 });
        var4 = arg0.field_259;

        let var6 = -1;
        let var7 = -1;
        this.method_672 = (): number => {
            return var6;
        };

        this.method_673 = (): number => {
            return var7;
        };
        let var8: Framebuffer | null = null;
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: unknown = undefined;
        const var12 = new Float32Array(1);
        var12[0] = 1e4;
        const var13 = new Float32Array(4);
        var13[0] = 2e3;
        var13[1] = 8e3;
        var13[2] = 2e3;
        var13[3] = 8e3;
        this.method_674 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_591();
            if (var1 === undefined) {
                var1 = var8.method_518();
            }
            return var1;
        };

        this.method_675 = () => {
            return var8;
        };

        this.method_676 = (): number => {
            return var12[0];
        };

        this.method_677 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_678 = (): number => {
            return var13[0];
        };

        this.method_679 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_680 = (): number => {
            return var13[1];
        };

        this.method_681 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_682 = (): number => {
            return var13[2];
        };

        this.method_683 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_684 = (): number => {
            return var13[3];
        };

        this.method_685 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_686 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_663 = () => {
            return var19.isEnabled(EffectType.field_600);
        };

        this.method_664 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_600);
            } else {
                var19.disable(EffectType.field_600);
            }
        };

        this.method_142 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7482 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_452();
                if (var4.method_592()) {
                    var19.enable(EffectType.field_612);
                } else {
                    var19.disable(EffectType.field_612);
                }
                var8 = var4.method_188(var6, var7, true, false, false);
                var8.method_166();
                var9 = var4.method_188(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_166();
                var10 = var4.method_188(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_166();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_456 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('709 ');
            }
            method_7482(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_248(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_758;
            if (var4.method_592()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_458 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('710 ');
            }
            if (var4.method_592()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_451 = (): void => {};

        this.method_452 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_167();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_515 = (): void => {
            var18 = false;
        };

        this.method_516 = function method_4204(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_510();
            method_7483(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7483(var9!.method_518()!, var10, 0, 1 / var9!.method_518()!.getHeight());
            method_7484(arg0, var10!.method_518()!, this.method_674()!, arg1);
            var4.method_512();
        };

        method_7483 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_670.id, undefined);
            ShaderManager.method_507(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            gl.uniform2f(var1.method_488(ShaderElement.field_390.id)!, arg2, arg3);
            (method_7485 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7485)(var1, arg1, var14);
            var4.method_511();
        };

        method_7484 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_551.id, var19);
            ShaderManager.method_507(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_253, arg1.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_388.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_254, arg2.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_395.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_488(ShaderElement.field_344.id)!, false, var11);
            }
            gl.uniform1f(var1.method_488(ShaderElement.field_457.id)!, var12[0]);
            gl.uniform4f(var1.method_488(ShaderElement.field_458.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7485 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7485)(var1, arg3, var14);
            var4.method_511();
        };

        const method_7485 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_248(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var17 === undefined) {
                    var17 = new ScreenQuad(var4);
                }
                const var3 = var6;
                const var4_2 = var7;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4_2)) {
                    arg3[1] = var4_2 - (arg3[1] + arg3[3]);
                    const var5 = arg3[0] / var3;
                    const var6_2 = arg3[1] / var4_2;
                    const var7_2 = (arg3[0] + arg3[2]) / var3;
                    const var8 = (arg3[1] + arg3[3]) / var4_2;
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3], var5, var6_2, var7_2, var8);
                } else {
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var17.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var4.setBlendState(false);
            const gl = var4.gl!;
            gl.uniformMatrix4fv(arg0.method_488(ShaderElement.field_340.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_459.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_466.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
