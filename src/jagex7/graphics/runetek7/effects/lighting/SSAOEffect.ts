import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 831 obf: bootstrap.bmk.a
// 831 obf: bootstrap.bmk
export class SSAOEffect extends Effect {
    // 831 obf: bootstrap._khu
    readonly method_507: () => number;

    // 831 obf: bootstrap._khv
    readonly method_508: () => number;

    // 831 obf: bootstrap._khx
    readonly method_509: () => unknown;

    // 831 obf: bootstrap._khz
    readonly method_510: () => { method_451: () => Texture2D | undefined; method_417: () => void; method_418: () => void } | null;

    // 831 obf: bootstrap._kia
    readonly method_511: () => unknown;

    // 831 obf: bootstrap._kib
    readonly method_512: () => unknown;

    // 831 obf: bootstrap._kic
    readonly method_513: () => boolean;

    // 831 obf: bootstrap._dqs
    readonly method_514: () => unknown;

    // 831 obf: bootstrap._dqu
    readonly method_515: (arg0: unknown) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._dqb
    override readonly method_353: () => void;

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
    readonly method_481: (
        arg0: {
            // 831 obf: bootstrap._eyh
            method_442: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 831 obf: bootstrap.bmk.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_930: unknown;
                clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                clear: (arg0: unknown) => void;
                COLOR_BUFFER_BIT: unknown;
                depthFunc: (arg0: unknown) => void;
                LEQUAL: unknown;
                LESS: unknown;
                TEXTURE_2D: unknown;
                uniform1i: (arg0: unknown, arg1: unknown) => void;
                uniform1f: (arg0: unknown, arg1: number) => void;
                uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
                uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                TRIANGLES: unknown;
                UNSIGNED_SHORT: unknown;
            };
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_478: () => void;
            method_479: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_484: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('339 ');
        }

        let method_7569: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7570: (
            arg0: {
                // 831 obf: bootstrap._eyh
                method_442: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_7571: (
            arg0: {
                // 831 obf: bootstrap._eyh
                method_442: () => unknown;
            },
            arg1: Texture2D,
            arg2: unknown
        ) => void;

        let var5: typeof arg0.field_936;
        let var6 = 0;
        super({ field_934: EffectId.field_644 });
        var5 = arg0.field_936;

        let var7 = -1;
        let var8 = -1;
        this.method_507 = (): number => {
            return var7;
        };

        this.method_508 = (): number => {
            return var8;
        };
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: Framebuffer | null = null;
        let var12: Framebuffer | null = null;
        let var13: Texture2D | null = null;
        this.method_509 = () => {
            if (var9 === null) {
                return null;
            }
            return var9.method_451();
        };

        this.method_510 = () => var9;

        this.method_511 = () => {
            if (var10 === null) {
                return null;
            }
            return var10.method_451();
        };

        this.method_512 = () => {
            if (var11 === null) {
                return null;
            }
            return var11.method_451();
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_513 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_514 = () => {
            return var19.isEnabled(EffectType.field_669);
        };

        this.method_515 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_669);
            } else {
                var19.disable(EffectType.field_669);
            }
        };

        this.method_434 = (arg0: number): void => {
            var6 = arg0;
        };

        const method_7568 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3 = var9 === null || var10 === null || var11 === null || var12 === null;
            if (var7 !== var1 || var8 !== var2) {
                var7 = var1;
                var8 = var2;
                var3 = true;
            }
            if (var3) {
                this.method_349();
                var9 = var5.method_450(var7, var8, true, false, true);
                var9.method_417();
                var10 = var5.method_450(var7, var8, true, false, false);
                var10.method_417();
                var11 = var5.method_450(var7 * 0.75, var8 * 0.75, true, false, false);
                var11.method_417();
                var12 = var5.method_450(var7 * 0.75, var8 * 0.75, true, false, false);
                var12.method_417();
                var14 = mat4.ortho(0, var7, 0, var8, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new (ScreenQuad as (new (arg0: typeof var5) => ScreenQuad) & typeof ScreenQuad)(var5);
                }
                var16.set(0, 0, var7, var8);
            }
            if (var13 === null) {
                const var4_2 = new Uint8Array(65536);
                const var5_2 = vec3.create();
                for (let var6 = 0; var6 < 16384; var6++) {
                    var5_2[0] = Math.random();
                    var5_2[1] = Math.random();
                    var5_2[2] = Math.random();
                    (vec3.normalize as ((arg0: typeof var5_2) => number[]) & typeof vec3.normalize)(var5_2);
                    var4_2[var6 * 4 + 0] = var5_2[0] * 255;
                    var4_2[var6 * 4 + 1] = var5_2[1] * 255;
                    var4_2[var6 * 4 + 2] = var5_2[2] * 255;
                    var4_2[var6 * 4 + 3] = 255;
                }
                var13 = new (
                    Texture2D as (new (arg0: typeof var5, arg1: number, arg2: number, arg3: typeof var4_2, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(var5, 128, 128, var4_2, false);
                var13.method_446(var5.gl.field_930);
            }
        };

        this.method_353 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('340 ');
            }
            method_7568(var5.viewportWidth, var5.viewportHeight);
            var5.bindOnscreenFramebuffer(var9);
            var5.method_452(0, 0, var7, var8);
            var5.gl.clearColor(0, 0, 0, 0);
            var5.gl.clear(var5.gl.COLOR_BUFFER_BIT);
            var5.gl.depthFunc(var5.gl.LEQUAL);
            var18 = true;
        };

        this.method_355 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('341 ');
            }
            var5.gl.depthFunc(var5.gl.LESS);
            var5.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            this.clearInner();
            if (var9 !== null) {
                var9.method_418();
                var9 = null;
                var10!.method_418();
                var10 = null;
                var11!.method_418();
                var11 = null;
                var12!.method_418();
                var12 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_363 = (): void => {
            var18 = false;
        };

        this.method_481 = (arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void => {
            var5.method_478();
            method_7569(var9!.method_451() as Texture2D, var10);
            method_7570(
                var10!.method_451() as {
                    // 831 obf: bootstrap._eyh
                    method_442: () => unknown;
                },
                var11,
                1 / var10!.method_451()!.getWidth(),
                0
            );
            method_7570(
                var11!.method_451() as {
                    // 831 obf: bootstrap._eyh
                    method_442: () => unknown;
                },
                var12,
                0,
                1 / var11!.method_451()!.getHeight()
            );
            method_7571(arg0, var12!.method_451()!, arg1);
            var5.method_479();
        };

        method_7569 = (
            arg0: Texture2D,
            arg1: { method_451: () => Texture2D | undefined; method_417: () => void; method_418: () => void } | null
        ): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_644.id, undefined);
            ShaderManager.method_431(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_1039, arg0.method_442(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_410(ShaderElement.field_755.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_1040, var13!.method_442(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_410(ShaderElement.field_756.id), var3);
            const var4 = 1 / Math.max(arg0.getWidth(), arg0.getHeight());
            var5.gl.uniform1f(var1.method_410(ShaderElement.field_741.id), var4);
            (method_7572 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7572)(var1, arg1, var14);
            var5.method_484();
        };

        method_7570 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_983.id, undefined);
            ShaderManager.method_431(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_1039, arg0.method_442(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_410(ShaderElement.field_755.id), var2);
            var5.gl.uniform2f(var1.method_410(ShaderElement.field_758.id), arg2, arg3);
            (method_7572 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7572)(var1, arg1, var14);
            var5.method_484();
        };

        method_7571 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_998.id, var19);
            ShaderManager.method_431(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_1039, arg0.method_442(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_410(ShaderElement.field_755.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_1040, arg1.method_442(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_410(ShaderElement.field_756.id), var3);
            (method_7572 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14) => void) & typeof method_7572)(var1, arg2, var14);
            var5.method_484();
        };

        const method_7572 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(arg1 as { method_451: () => unknown; method_417: () => void; method_418: () => void } | null);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_452(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var17 === undefined) {
                    var17 = new (ScreenQuad as (new (arg0: typeof var5) => ScreenQuad) & typeof ScreenQuad)(var5);
                }
                const var3 = var7;
                const var4 = var8;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7_2 = (arg3[0] + arg3[2]) / var3;
                    const var8_2 = (arg3[1] + arg3[3]) / var4;
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7_2, var8_2);
                } else {
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                var17.bind();
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var5.setBlendState(false);
            (var5.gl.uniformMatrix4fv as ((arg0: unknown, arg1: boolean, arg2_2: typeof arg2) => void) & typeof var5.gl.uniformMatrix4fv)(
                arg0.method_410(ShaderElement.field_708.id),
                false,
                arg2
            );
            var5.gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
