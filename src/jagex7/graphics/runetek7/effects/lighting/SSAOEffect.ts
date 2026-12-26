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

// 854 obf: bootstrap.bnu.a
// 854 obf: bootstrap.bnu
export class SSAOEffect extends Effect {
    // 854 obf: bootstrap._kfi
    readonly method_676: () => number;

    // 854 obf: bootstrap._kfk
    readonly method_677: () => number;

    // 854 obf: bootstrap._kfl
    readonly method_678: () => unknown;

    // 854 obf: bootstrap._kfm
    readonly method_679: () => { method_322: () => Texture2D | undefined; method_129: () => void; method_128: () => void } | null;

    // 854 obf: bootstrap._kfo
    readonly method_680: () => unknown;

    // 854 obf: bootstrap._kfp
    readonly method_681: () => unknown;

    // 854 obf: bootstrap._kfq
    readonly method_682: () => boolean;

    // 854 obf: bootstrap._doo
    readonly method_618: () => unknown;

    // 854 obf: bootstrap._dop
    readonly method_619: (arg0: unknown) => void;

    // 854 obf: bootstrap._rz
    readonly method_291: (arg0: number) => void;

    // 854 obf: bootstrap._dnw
    override readonly method_123: () => void;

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
    readonly method_512: (
        arg0: {
            // 854 obf: bootstrap._eve
            method_130: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 854 obf: bootstrap.bnu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_339: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_324: () => void;
            method_325: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_326: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1340 ');
        }

        let method_7625: (arg0: Texture2D, arg1: Framebuffer | null) => void;
        let method_7626: (
            arg0: {
                // 854 obf: bootstrap._eve
                method_130: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_7627: (
            arg0: {
                // 854 obf: bootstrap._eve
                method_130: () => unknown;
            },
            arg1: Texture2D,
            arg2: unknown
        ) => void;

        let var5: typeof arg0.field_261;
        let var6 = 0;
        super({ field_83: EffectId.field_86 });
        var5 = arg0.field_261;

        let var7 = -1;
        let var8 = -1;
        this.method_676 = (): number => {
            return var7;
        };

        this.method_677 = (): number => {
            return var8;
        };
        let var9: Framebuffer | null = null;
        let var10: Framebuffer | null = null;
        let var11: Framebuffer | null = null;
        let var12: Framebuffer | null = null;
        let var13: Texture2D | null = null;
        this.method_678 = () => {
            if (var9 === null) {
                return null;
            }
            return var9.method_322();
        };

        this.method_679 = () => var9;

        this.method_680 = () => {
            if (var10 === null) {
                return null;
            }
            return var10.method_322();
        };

        this.method_681 = () => {
            if (var11 === null) {
                return null;
            }
            return var11.method_322();
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_682 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_618 = () => {
            return var19.isEnabled(EffectType.field_311);
        };

        this.method_619 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_311);
            } else {
                var19.disable(EffectType.field_311);
            }
        };

        this.method_291 = (arg0: number): void => {
            var6 = arg0;
        };

        const method_7624 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3 = var9 === null || var10 === null || var11 === null || var12 === null;
            if (var7 !== var1 || var8 !== var2) {
                var7 = var1;
                var8 = var2;
                var3 = true;
            }
            if (var3) {
                this.method_119();
                var9 = var5.method_320(var7, var8, true, false, true);
                var9.method_129();
                var10 = var5.method_320(var7, var8, true, false, false);
                var10.method_129();
                var11 = var5.method_320(var7 * 0.75, var8 * 0.75, true, false, false);
                var11.method_129();
                var12 = var5.method_320(var7 * 0.75, var8 * 0.75, true, false, false);
                var12.method_129();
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
                var13.method_315(var5.gl.field_339);
            }
        };

        this.method_123 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1341 ');
            }
            method_7624(var5.viewportWidth, var5.viewportHeight);
            var5.bindOnscreenFramebuffer(var9);
            var5.method_323(0, 0, var7, var8);
            var5.gl.clearColor(0, 0, 0, 0);
            var5.gl.clear(var5.gl.COLOR_BUFFER_BIT);
            var5.gl.depthFunc(var5.gl.LEQUAL);
            var18 = true;
        };

        this.method_125 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1342 ');
            }
            var5.gl.depthFunc(var5.gl.LESS);
            var5.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_118 = (): void => {};

        this.method_119 = (): void => {
            this.clearInner();
            if (var9 !== null) {
                var9.method_128();
                var9 = null;
                var10!.method_128();
                var10 = null;
                var11!.method_128();
                var11 = null;
                var12!.method_128();
                var12 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_131 = (): void => {
            var18 = false;
        };

        this.method_512 = (arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void => {
            var5.method_324();
            method_7625(var9!.method_322() as Texture2D, var10);
            method_7626(
                var10!.method_322() as {
                    // 854 obf: bootstrap._eve
                    method_130: () => unknown;
                },
                var11,
                1 / var10!.method_322()!.getWidth(),
                0
            );
            method_7626(
                var11!.method_322() as {
                    // 854 obf: bootstrap._eve
                    method_130: () => unknown;
                },
                var12,
                0,
                1 / var11!.method_322()!.getHeight()
            );
            method_7627(arg0, var12!.method_322()!, arg1);
            var5.method_325();
        };

        method_7625 = (
            arg0: Texture2D,
            arg1: { method_322: () => Texture2D | undefined; method_129: () => void; method_128: () => void } | null
        ): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_86.id, undefined);
            ShaderManager.method_288(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_254, arg0.method_130(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_274(ShaderElement.field_148.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_255, var13!.method_130(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_274(ShaderElement.field_149.id), var3);
            const var4 = 1 / Math.max(arg0.getWidth(), arg0.getHeight());
            var5.gl.uniform1f(var1.method_274(ShaderElement.field_134.id), var4);
            (method_7628 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7628)(var1, arg1, var14);
            var5.method_326();
        };

        method_7626 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_382.id, undefined);
            ShaderManager.method_288(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_254, arg0.method_130(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_274(ShaderElement.field_148.id), var2);
            var5.gl.uniform2f(var1.method_274(ShaderElement.field_151.id), arg2, arg3);
            (method_7628 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7628)(var1, arg1, var14);
            var5.method_326();
        };

        method_7627 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_397.id, var19);
            ShaderManager.method_288(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_254, arg0.method_130(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_274(ShaderElement.field_148.id), var2);
            const var3 = var5.bindTexture(TextureUnits.field_255, arg1.method_130(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_274(ShaderElement.field_149.id), var3);
            (method_7628 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14) => void) & typeof method_7628)(var1, arg2, var14);
            var5.method_326();
        };

        const method_7628 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(arg1 as { method_322: () => unknown; method_129: () => void; method_128: () => void } | null);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_323(0, 0, var1, var2);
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
                arg0.method_274(ShaderElement.field_101.id),
                false,
                arg2
            );
            var5.gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
