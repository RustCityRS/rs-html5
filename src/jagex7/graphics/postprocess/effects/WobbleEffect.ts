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

// 783 obf: bootstrap.go.a
// 783 obf: bootstrap.go
export class WobbleEffect extends Effect {
    // 783 obf: bootstrap._dns
    readonly method_714: () => number;

    // 783 obf: bootstrap._dnt
    readonly method_715: () => number;

    // 783 obf: bootstrap._dnu
    readonly method_716: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._dnw
    readonly method_717: () => Framebuffer | null;

    // 783 obf: bootstrap._dny
    readonly method_719: () => boolean;

    // 783 obf: bootstrap._doa
    readonly method_720: () => unknown;

    // 783 obf: bootstrap._doc
    readonly method_721: (arg0: unknown) => void;

    // 783 obf: bootstrap._rq
    readonly method_698: (arg0: number) => void;

    // 783 obf: bootstrap._dnk
    override readonly method_704: (arg0?: unknown) => void;

    // 783 obf: bootstrap._dnm
    override readonly method_706: (arg0?: unknown) => void;

    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._dod
    readonly method_393: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 783 obf: bootstrap.go.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: typeof RT7Core;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('982 ');
        }

        let method_7413: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_916: EffectId.field_381 });
        var3 = arg0.field_159;

        let var5 = -1;
        let var6 = -1;
        this.method_714 = (): number => {
            return var5;
        };

        this.method_715 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_716 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.method_718();
        };

        this.method_717 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_719 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_720 = () => {
            return var13.isEnabled(EffectType.field_404);
        };

        this.method_721 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.field_404);
            } else {
                var13.disable(EffectType.field_404);
            }
        };

        this.method_698 = (arg0: number): void => {
            var4 = arg0;
        };

        const method_7412 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_700();
                var7 = var3.method_709(var5, var6, false, false, false);
                var7.method_65();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_704 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('983 ');
            }
            method_7412(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.method_710(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_706 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('984 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.method_699 = (): void => {};

        this.method_700 = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.method_66();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_722 = (): void => {
            var12 = false;
        };

        this.method_393 = function method_4185(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.method_711();
            method_7413(arg0, this.method_716()!, arg1);
            var3.method_712();
        };

        method_7413 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_381.id, var13);
            ShaderManager.method_695(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_153, arg1.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_277.id)!, var3_2);
            gl.uniform1f(var1.method_658(ShaderElement.field_312.id)!, var4);
            (method_7414 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_7414)(var1, arg2, var8);
            var3.method_713();
        };

        const method_7414 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.method_710(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_658(ShaderElement.field_229.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
