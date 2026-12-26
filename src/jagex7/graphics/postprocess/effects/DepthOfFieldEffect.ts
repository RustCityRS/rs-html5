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

// 783 obf: bootstrap.gd.a
// 783 obf: bootstrap.gd
export class DepthOfFieldEffect extends Effect {
    // 783 obf: bootstrap._hwl
    readonly method_958: () => number;

    // 783 obf: bootstrap._hwn
    readonly method_959: () => number;

    // 783 obf: bootstrap._hwp
    readonly method_960: () => Texture2D | null | undefined;

    // 783 obf: bootstrap._hwq
    readonly method_961: () => Framebuffer | null;

    // 783 obf: bootstrap._hwr
    readonly method_962: () => number;

    // 783 obf: bootstrap._hws
    readonly method_963: (arg0: number) => void;

    // 783 obf: bootstrap._hwt
    readonly method_964: () => number;

    // 783 obf: bootstrap._hwu
    readonly method_965: (arg0: number) => void;

    // 783 obf: bootstrap._hwv
    readonly method_966: () => number;

    // 783 obf: bootstrap._hwx
    readonly method_967: (arg0: number) => void;

    // 783 obf: bootstrap._hwy
    readonly method_968: () => number;

    // 783 obf: bootstrap._hxa
    readonly method_969: (arg0: number) => void;

    // 783 obf: bootstrap._hxb
    readonly method_970: () => number;

    // 783 obf: bootstrap._hxd
    readonly method_971: (arg0: number) => void;

    // 783 obf: bootstrap._hxf
    readonly method_972: () => boolean;

    // 783 obf: bootstrap._doa
    readonly method_720: () => unknown;

    // 783 obf: bootstrap._doc
    readonly method_721: (arg0: unknown) => void;

    // 783 obf: bootstrap._rq
    readonly method_698: (arg0: number) => void;

    // 783 obf: bootstrap._dnk
    override readonly method_704: (arg0: {
        // 783 obf: bootstrap._hxg
        field_1181: unknown;
    }) => void;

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

    // 783 obf: bootstrap.gd.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: typeof RT7Core;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1170 ');
        }

        let method_7467: (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number) => void;
        let method_7468: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null) => void;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_916: EffectId.field_380 });
        var4 = arg0.field_159;

        let var6 = -1;
        let var7 = -1;
        this.method_958 = (): number => {
            return var6;
        };

        this.method_959 = (): number => {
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
        this.method_960 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.method_957();
            if (var1 === undefined) {
                var1 = var8.method_718();
            }
            return var1;
        };

        this.method_961 = () => {
            return var8;
        };

        this.method_962 = (): number => {
            return var12[0];
        };

        this.method_963 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_964 = (): number => {
            return var13[0];
        };

        this.method_965 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_966 = (): number => {
            return var13[1];
        };

        this.method_967 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_968 = (): number => {
            return var13[2];
        };

        this.method_969 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_970 = (): number => {
            return var13[3];
        };

        this.method_971 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_972 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_720 = () => {
            return var19.isEnabled(EffectType.field_403);
        };

        this.method_721 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.field_403);
            } else {
                var19.disable(EffectType.field_403);
            }
        };

        this.method_698 = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7466 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.method_700();
                if (var4.method_956()) {
                    var19.enable(EffectType.field_415);
                } else {
                    var19.disable(EffectType.field_415);
                }
                var8 = var4.method_709(var6, var7, true, false, false);
                var8.method_65();
                var9 = var4.method_709(var6 * 0.5, var7 * 0.5, true, false, false);
                var9.method_65();
                var10 = var4.method_709(var6 * 0.5, var7 * 0.5, true, false, false);
                var10.method_65();
                var14 = mat4.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                var16.set(0, 0, var6, var7);
            }
        };

        this.method_704 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1171 ');
            }
            method_7466(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.method_710(0, 0, var6, var7);
            const gl = var4.gl!;
            gl.clearColor(1, 1, 1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_1181;
            if (var4.method_956()) {
                gl.colorMask(false, false, false, false);
            }
        };

        this.method_706 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1172 ');
            }
            if (var4.method_956()) {
                const gl = var4.gl!;
                gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.method_699 = (): void => {};

        this.method_700 = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.method_66();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_722 = (): void => {
            var18 = false;
        };

        this.method_393 = function method_4244(arg0: Texture2D, arg1: Framebuffer | null, arg2?: unknown, arg3?: unknown): void {
            var4.method_711();
            method_7467(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7467(var9!.method_718()!, var10, 0, 1 / var9!.method_718()!.getHeight());
            method_7468(arg0, var10!.method_718()!, this.method_960()!, arg1);
            var4.method_712();
        };

        method_7467 = (arg0: Texture2D, arg1: Framebuffer | null, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_888.id, undefined);
            ShaderManager.method_695(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            gl.uniform2f(var1.method_658(ShaderElement.field_279.id)!, arg2, arg3);
            (method_7469 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7469)(var1, arg1, var14);
            var4.method_713();
        };

        method_7468 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: Framebuffer | null): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_380.id, var19);
            ShaderManager.method_695(var1, true);
            const gl = var4.gl!;
            const var2 = var4.bindTexture(TextureUnits.field_152, arg0.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_153, arg1.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_277.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.field_154, arg2.method_180(), gl.TEXTURE_2D);
            gl.uniform1i(var1.method_658(ShaderElement.field_284.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof gl.uniformMatrix4fv
                )(var1.method_658(ShaderElement.field_233.id)!, false, var11);
            }
            gl.uniform1f(var1.method_658(ShaderElement.field_346.id)!, var12[0]);
            gl.uniform4f(var1.method_658(ShaderElement.field_347.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7469 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7469)(var1, arg3, var14);
            var4.method_713();
        };

        const method_7469 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var4.bindOnscreenFramebuffer(arg1);
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.method_710(0, 0, var1, var2);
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
            gl.uniformMatrix4fv(arg0.method_658(ShaderElement.field_229.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
