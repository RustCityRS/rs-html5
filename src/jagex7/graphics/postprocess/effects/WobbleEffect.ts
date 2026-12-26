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

// 831 obf: bootstrap.bvk.a
// 831 obf: bootstrap.bvk
export class WobbleEffect extends Effect {
    // 831 obf: bootstrap._dqk
    readonly method_578: () => number;

    // 831 obf: bootstrap._dql
    readonly method_579: () => number;

    // 831 obf: bootstrap._dqn
    readonly method_580: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._dqp
    readonly method_581: () => Framebuffer | null;

    // 831 obf: bootstrap._dqr
    readonly method_582: () => boolean;

    // 831 obf: bootstrap._dqs
    readonly method_514: () => unknown;

    // 831 obf: bootstrap._dqu
    readonly method_515: (arg0: unknown) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._dqb
    override readonly method_353: (arg0?: unknown) => void;

    // 831 obf: bootstrap._dqd
    override readonly method_355: (arg0?: unknown) => void;

    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._dqv
    readonly method_481: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown) => void;

    // 831 obf: bootstrap.bvk.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('80 ');
        }

        let method_7593: (arg0: Texture2D, arg1: Texture2D, arg2: Framebuffer | null) => void;

        let var3: typeof RT7Core;
        let var4 = 0;
        super({ field_934: EffectId.field_657 });
        var3 = arg0.field_936;

        let var5 = -1;
        let var6 = -1;
        this.method_578 = (): number => {
            return var5;
        };

        this.method_579 = (): number => {
            return var6;
        };
        let var7: Framebuffer | null = null;
        this.method_580 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.method_451();
        };

        this.method_581 = () => var7;
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_582 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_514 = () => {
            return var13.isEnabled(EffectType.field_671);
        };

        this.method_515 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.field_671);
            } else {
                var13.disable(EffectType.field_671);
            }
        };

        this.method_434 = (arg0: number): void => {
            var4 = arg0;
        };

        const method_7592 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_349();
                var7 = var3.method_450(var5, var6, false, false, false);
                var7.method_417();
                var8 = mat4.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                var10.set(0, 0, var5, var6);
            }
        };

        this.method_353 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('81 ');
            }
            method_7592(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.method_452(0, 0, var5, var6);
            const gl = var3.gl!;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.depthFunc(gl.LEQUAL);
            var12 = true;
        };

        this.method_355 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('82 ');
            }
            const gl = var3.gl!;
            gl.depthFunc(gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.method_418();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_363 = (): void => {
            var12 = false;
        };

        this.method_481 = function method_4316(arg0, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var3.method_478();
            method_7593(arg0, this.method_580()!, arg1);
            var3.method_479();
        };

        method_7593 = (arg0, arg1, arg2: Framebuffer | null): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_657.id, var13);
            ShaderManager.method_431(var1, true);
            const gl = var3.gl!;
            const var2 = var3.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_1040, arg1.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_756.id)!, var3_2);
            gl.uniform1f(var1.method_410(ShaderElement.field_791.id)!, var4);
            (method_7594 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_7594)(var1, arg2, var8);
            var3.method_484();
        };

        const method_7594 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.method_452(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_410(ShaderElement.field_708.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
