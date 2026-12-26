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

// 854 obf: bootstrap.jd.a
// 854 obf: bootstrap.jd
export class WobbleEffect extends Effect {
    // 854 obf: bootstrap._dod
    readonly method_613: () => number;

    // 854 obf: bootstrap._dog
    readonly method_614: () => number;

    // 854 obf: bootstrap._doi
    readonly method_615: () => Texture2D | null | undefined;

    // 854 obf: bootstrap._dok
    readonly method_616: () => Framebuffer | null;

    // 854 obf: bootstrap._don
    readonly method_617: () => boolean;

    // 854 obf: bootstrap._doo
    readonly method_618: () => unknown;

    // 854 obf: bootstrap._dop
    readonly method_619: (arg0: unknown) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap._dnw
    override readonly method_123: (arg0?: unknown) => void;

    // 854 obf: bootstrap._dnx
    override readonly method_125: (arg0?: unknown) => void;

    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._doq
    readonly method_512: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 854 obf: bootstrap.jd.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: typeof RT7Core;
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1080 ');
        }

        let method_7603: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_83: EffectId.field_99 });
        var3 = arg0.field_261;

        let var5 = -1;
        let var6 = -1;
        this.method_613 = (): number => {
            return var5;
        };

        this.method_614 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_615 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.method_322();
        };

        this.method_616 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_617 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_618 = () => {
            return var13.isEnabled(EffectType.field_313);
        };

        this.method_619 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.field_313);
            } else {
                var13.disable(EffectType.field_313);
            }
        };

        this.method_291 = (arg0: number): void => {
            var4 = arg0;
        };

        const method_7602 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_119();
                var7 = var3.method_320(var5, var6, false, false, false);
                var7.method_129();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_123 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1081 ');
            }
            method_7602(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.method_323(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_125 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1082 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.method_118 = (): void => {};

        this.method_119 = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.method_128();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_131 = (): void => {
            var12 = false;
        };

        this.method_512 = function method_4255(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.method_324();
            method_7603(arg0, this.method_615()!, arg1);
            var3.method_325();
        };

        method_7603 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_99.id, var13);
            ShaderManager.method_288(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_254, arg0.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_255, arg1.method_130(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_274(ShaderElement.field_149.id)!, var3_2);
            gl.uniform1f(var1.method_274(ShaderElement.field_184.id)!, var4);
            (method_7604 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_7604)(var1, arg2, var8);
            var3.method_326();
        };

        const method_7604 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.method_323(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_274(ShaderElement.field_101.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
