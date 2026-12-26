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

// 789 obf: bootstrap.bcr.a
// 789 obf: bootstrap.bcr
export class WobbleEffect extends Effect {
    // 789 obf: bootstrap._doy
    readonly method_665: () => number;

    // 789 obf: bootstrap._doz
    readonly method_666: () => number;

    // 789 obf: bootstrap._dpa
    readonly method_667: () => Texture2D | null | undefined;

    // 789 obf: bootstrap._dpb
    readonly method_668: () => Framebuffer | null;

    // 789 obf: bootstrap._dpd
    readonly method_669: () => boolean;

    // 789 obf: bootstrap._dpf
    readonly method_663: () => unknown;

    // 789 obf: bootstrap._dph
    readonly method_664: (arg0: unknown) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap._dop
    override readonly method_456: (arg0?: unknown) => void;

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

    // 789 obf: bootstrap.bcr.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: typeof RT7Core;
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('520 ');
        }

        let method_7475: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_628: EffectId.field_552 });
        var3 = arg0.field_259;

        let var5 = -1;
        let var6 = -1;
        this.method_665 = (): number => {
            return var5;
        };

        this.method_666 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_667 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.method_518();
        };

        this.method_668 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_669 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_663 = () => {
            return var13.isEnabled(EffectType.field_601);
        };

        this.method_664 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.field_601);
            } else {
                var13.disable(EffectType.field_601);
            }
        };

        this.method_142 = (arg0: number): void => {
            var4 = arg0;
        };

        const method_7474 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_452();
                var7 = var3.method_188(var5, var6, false, false, false);
                var7.method_166();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_456 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('521 ');
            }
            method_7474(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.method_248(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_458 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('522 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.method_451 = (): void => {};

        this.method_452 = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.method_167();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_515 = (): void => {
            var12 = false;
        };

        this.method_516 = function method_4200(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.method_510();
            method_7475(arg0, this.method_667()!, arg1);
            var3.method_512();
        };

        method_7475 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_552.id, var13);
            ShaderManager.method_507(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_253, arg1.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_488(ShaderElement.field_388.id)!, var3_2);
            gl.uniform1f(var1.method_488(ShaderElement.field_423.id)!, var4);
            (method_7476 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_7476)(var1, arg2, var8);
            var3.method_511();
        };

        const method_7476 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.method_248(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_488(ShaderElement.field_340.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_459.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_466.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
