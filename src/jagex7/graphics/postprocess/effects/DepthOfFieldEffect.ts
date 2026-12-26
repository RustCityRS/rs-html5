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

// 831 obf: bootstrap.wt.a
// 831 obf: bootstrap.wt
export class DepthOfFieldEffect extends Effect {
    // 831 obf: bootstrap._ijb
    readonly method_548: () => number;

    // 831 obf: bootstrap._ijd
    readonly method_549: () => number;

    // 831 obf: bootstrap._ije
    readonly method_550: () => Texture2D | null | undefined;

    // 831 obf: bootstrap._ijg
    readonly method_551: () => Framebuffer | null;

    // 831 obf: bootstrap._iji
    readonly method_552: () => number;

    // 831 obf: bootstrap._ijk
    readonly method_553: (arg0: number) => void;

    // 831 obf: bootstrap._ijm
    readonly method_554: () => number;

    // 831 obf: bootstrap._ijo
    readonly method_555: (arg0: number) => void;

    // 831 obf: bootstrap._ijp
    readonly method_556: () => number;

    // 831 obf: bootstrap._ijq
    readonly method_557: (arg0: number) => void;

    // 831 obf: bootstrap._ijs
    readonly method_558: () => number;

    // 831 obf: bootstrap._ijt
    readonly method_559: (arg0: number) => void;

    // 831 obf: bootstrap._ijv
    readonly method_560: () => number;

    // 831 obf: bootstrap._ijx
    readonly method_561: (arg0: number) => void;

    // 831 obf: bootstrap._ijz
    readonly method_562: () => boolean;

    // 831 obf: bootstrap._dqs
    readonly method_514: () => unknown;

    // 831 obf: bootstrap._dqu
    readonly method_515: (arg0: unknown) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._dqb
    override readonly method_353: (arg0: {
        // 831 obf: bootstrap._ika
        field_1115: unknown;
    }) => void;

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

    // 831 obf: bootstrap.wt.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('279 ');
        }

        let method_7583: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7584: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_934: EffectId.field_656 });
        var4 = arg0.field_936;

        let var6 = -1;
        let var7 = -1;
        this.method_548 = (): number => {
            return var6;
        };

        this.method_549 = (): number => {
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
        this.method_550 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_520();
            if (var1 === undefined) {
                var1 = var8.method_451();
            }
            return var1;
        };

        this.method_551 = () => {
            return var8;
        };

        this.method_552 = (): number => {
            return var12[0];
        };

        this.method_553 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_554 = (): number => {
            return var13[0];
        };

        this.method_555 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_556 = (): number => {
            return var13[1];
        };

        this.method_557 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_558 = (): number => {
            return var13[2];
        };

        this.method_559 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_560 = (): number => {
            return var13[3];
        };

        this.method_561 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_562 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_514 = () => {
            return var19.isEnabled(EffectType.field_670);
        };

        this.method_515 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_670);
            } else {
                var19.disable(EffectType.field_670);
            }
        };

        this.method_434 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7582 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_349();
                if (var4.method_521()) {
                    var19.enable(EffectType.field_682);
                } else {
                    var19.disable(EffectType.field_682);
                }
                var8 = var4.method_450(var6, var7, true, false, false);
                var8.method_417();
                var9 = var4.method_450(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_417();
                var10 = var4.method_450(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_417();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_353 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('280 ');
            }
            method_7582(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_452(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_1115;
            if (var4.method_521()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_355 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('281 ');
            }
            if (var4.method_521()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_418();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_363 = (): void => {
            var18 = false;
        };

        this.method_481 = function method_4311(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_478();
            method_7583(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7583(var9!.method_451()!, var10, 0, 1 / var9!.method_451()!.getHeight());
            method_7584(arg0, var10!.method_451()!, this.method_550()!, arg1);
            var4.method_479();
        };

        method_7583 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_983.id, undefined);
            ShaderManager.method_431(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            gl.uniform2f(var1.method_410(ShaderElement.field_758.id)!, arg2, arg3);
            (method_7585 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7585)(var1, arg1, var14);
            var4.method_484();
        };

        method_7584 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_656.id, var19);
            ShaderManager.method_431(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_1040, arg1.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_756.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_1041, arg2.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_410(ShaderElement.field_763.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_410(ShaderElement.field_712.id)!, false, var11);
            }
            gl.uniform1f(var1.method_410(ShaderElement.field_825.id)!, var12[0]);
            gl.uniform4f(var1.method_410(ShaderElement.field_826.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7585 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7585)(var1, arg3, var14);
            var4.method_484();
        };

        const method_7585 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_452(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_410(ShaderElement.field_708.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
