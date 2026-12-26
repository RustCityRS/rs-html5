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

// 822 obf: bootstrap.bzs.a
// 822 obf: bootstrap.bzs
export class SSAOEffect extends Effect {
    // 822 obf: bootstrap._kcb
    readonly method_383: () => number;

    // 822 obf: bootstrap._kcc
    readonly method_384: () => number;

    // 822 obf: bootstrap._kcd
    readonly method_385: () => unknown;

    // 822 obf: bootstrap._kcf
    readonly method_386: () => { method_379: () => Texture2D | undefined; method_155: () => void; method_156: () => void } | null;

    // 822 obf: bootstrap._kch
    readonly method_387: () => unknown;

    // 822 obf: bootstrap._kci
    readonly method_388: () => unknown;

    // 822 obf: bootstrap._kck
    readonly method_389: () => boolean;

    // 822 obf: bootstrap._dqt
    readonly method_390: () => unknown;

    // 822 obf: bootstrap._dqv
    readonly method_391: (arg0: unknown) => void;

    // 822 obf: bootstrap._rt
    readonly method_196: (arg0: number) => void;

    // 822 obf: bootstrap._dqh
    override readonly method_282: () => void;

    // 822 obf: bootstrap._dqi
    override readonly method_284: (arg0?: unknown) => void;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._dqx
    readonly method_330: (
        arg0: {
            // 822 obf: bootstrap._exr
            method_165: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 822 obf: bootstrap.bzs.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_64: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_381: () => void;
            method_382: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_329: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('1076 ');
        }

        let method_7599: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7600: (
            arg0: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_7601: (
            arg0: {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            arg1: Texture2D,
            arg2: unknown
        ) => void;

        let var5: typeof arg0.field_236;
        let var6 = 0;
        super({ field_477: EffectId.field_127 });
        var5 = arg0.field_236;

        let var7 = -1;
        let var8 = -1;
        this.method_383 = (): number => {
            return var7;
        };

        this.method_384 = (): number => {
            return var8;
        };
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: Framebuffer | null = null;
        let var12: Framebuffer | null = null;
        let var13: Texture2D | null = null;
        this.method_385 = () => {
            if (var9 === null) {
                return null;
            }
            return var9.method_379();
        };

        this.method_386 = () => var9;

        this.method_387 = () => {
            if (var10 === null) {
                return null;
            }
            return var10.method_379();
        };

        this.method_388 = () => {
            if (var11 === null) {
                return null;
            }
            return var11.method_379();
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_389 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_390 = () => {
            return var19.isEnabled(EffectType.field_128);
        };

        this.method_391 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_128);
            } else {
                var19.disable(EffectType.field_128);
            }
        };

        this.method_196 = (arg0: number): void => {
            var6 = arg0;
        };

        const method_7598 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3 = var9 === null || var10 === null || var11 === null || var12 === null;
            if (var7 !== var1 || var8 !== var2) {
                var7 = var1;
                var8 = var2;
                var3 = true;
            }
            if (var3) {
                this.method_278();
                var9 = var5.method_173(var7, var8, true, false, true);
                var9.method_155();
                var10 = var5.method_173(var7, var8, true, false, false);
                var10.method_155();
                var11 = var5.method_173(var7 * 0.75, var8 * 0.75, true, false, false);
                var11.method_155();
                var12 = var5.method_173(var7 * 0.75, var8 * 0.75, true, false, false);
                var12.method_155();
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
                var13.method_169(var5.gl.field_64);
            }
        };

        this.method_282 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1077 ');
            }
            method_7598(var5.viewportWidth, var5.viewportHeight);
            var5.bindOnscreenFramebuffer(var9);
            var5.method_380(0, 0, var7, var8);
            var5.gl.clearColor(0, 0, 0, 0);
            var5.gl.clear(var5.gl.COLOR_BUFFER_BIT);
            var5.gl.depthFunc(var5.gl.LEQUAL);
            var18 = true;
        };

        this.method_284 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1078 ');
            }
            var5.gl.depthFunc(var5.gl.LESS);
            var5.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_277 = (): void => {};

        this.method_278 = (): void => {
            this.clearInner();
            if (var9 !== null) {
                var9.method_156();
                var9 = null;
                var10!.method_156();
                var10 = null;
                var11!.method_156();
                var11 = null;
                var12!.method_156();
                var12 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_292 = (): void => {
            var18 = false;
        };

        this.method_330 = (arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void => {
            var5.method_381();
            method_7599(var9!.method_379() as Texture2D, var10);
            method_7600(
                var10!.method_379() as {
                    // 822 obf: bootstrap._exr
                    method_165: () => unknown;
                },
                var11,
                1 / var10!.method_379()!.getWidth(),
                0
            );
            method_7600(
                var11!.method_379() as {
                    // 822 obf: bootstrap._exr
                    method_165: () => unknown;
                },
                var12,
                0,
                1 / var11!.method_379()!.getHeight()
            );
            method_7601(arg0, var12!.method_379()!, arg1);
            var5.method_382();
        };

        method_7599 = (
            arg0: Texture2D,
            arg1: { method_379: () => Texture2D | undefined; method_155: () => void; method_156: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_127.id, undefined);
            ShaderManager.method_324(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_225, arg0.method_165(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_310(ShaderElement.field_290.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_226, var13!.method_165(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_310(ShaderElement.field_291.id), var3);
            const var4 = 1 / Math.max(arg0.getWidth(), arg0.getHeight());
            var5.gl.uniform1f(var1.method_310(ShaderElement.field_276.id), var4);
            (method_7602 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7602)(var1, arg1, var14);
            var5.method_329();
        };

        method_7600 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_459.id, undefined);
            ShaderManager.method_324(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_225, arg0.method_165(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_310(ShaderElement.field_290.id), var2);
            var5.gl.uniform2f(var1.method_310(ShaderElement.field_293.id), arg2, arg3);
            (method_7602 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7602)(var1, arg1, var14);
            var5.method_329();
        };

        method_7601 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_474.id, var19);
            ShaderManager.method_324(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_225, arg0.method_165(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_310(ShaderElement.field_290.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_226, arg1.method_165(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_310(ShaderElement.field_291.id), var3);
            (method_7602 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14) => void) & typeof method_7602)(var1, arg2, var14);
            var5.method_329();
        };

        const method_7602 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(arg1 as { method_379: () => unknown; method_155: () => void; method_156: () => void } | null);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_380(0, 0, var1, var2);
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
                arg0.method_310(ShaderElement.field_243.id),
                false,
                arg2
            );
            var5.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
