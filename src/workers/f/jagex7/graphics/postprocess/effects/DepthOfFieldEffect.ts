import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4_ } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 854 obf: f.dgs.a
// 854 obf: f.dgs
export class DepthOfFieldEffect extends Effect {
    // 854 obf: f._nrl
    readonly method_5581: () => number;

    // 854 obf: f._nrn
    readonly method_5582: () => number;

    // 854 obf: f._nrp
    readonly method_5583: () => unknown;

    // 854 obf: f._nrr
    readonly method_5584: () => {
        getDepthTexture: () => unknown;
        getColorTexture: () => unknown;
        incRefCount: () => void;
        decRefCount: () => void;
    } | null;

    // 854 obf: f._nrt
    readonly method_5585: () => number;

    // 854 obf: f._nru
    readonly method_5586: (arg0: number) => void;

    // 854 obf: f._nrv
    readonly method_5587: () => number;

    // 854 obf: f._nrw
    readonly method_5588: (arg0: number) => void;

    // 854 obf: f._nry
    readonly method_5589: () => number;

    // 854 obf: f._nrz
    readonly method_5590: (arg0: number) => void;

    // 854 obf: f._nsa
    readonly method_5591: () => number;

    // 854 obf: f._nsb
    readonly method_5592: (arg0: number) => void;

    // 854 obf: f._nsc
    readonly method_5593: () => number;

    // 854 obf: f._nse
    readonly method_5594: (arg0: number) => void;

    // 854 obf: f._nsf
    readonly method_5595: () => boolean;

    // 854 obf: f._ehy
    readonly method_5522: () => unknown;

    // 854 obf: f._ehz
    readonly method_5523: (arg0: unknown) => void;

    // 854 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 854 obf: f._efo
    override readonly method_5506: (arg0: {
        // 854 obf: f._nsg
        field_7500: unknown;
    }) => void;

    // 854 obf: f._efq
    override readonly method_5508: (arg0?: unknown) => void;

    // 854 obf: f._efk
    override readonly enableInner: () => void;

    // 854 obf: f._efm
    override readonly disableInner: () => void;

    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown) => void;

    // 854 obf: f.dgs.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: {
            isDepthTextureSupported: () => unknown;
            method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: {
                    getDepthTexture: () => unknown;
                    getColorTexture: () => unknown;
                    incRefCount: () => void;
                    decRefCount: () => void;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_5516: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7384 === undefined) {
            throw new Error('1979 ');
        }

        let method_8052: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_8053: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown) => void;

        let var4: typeof arg0.field_7384;
        let var5 = 0;
        super({ field_7406: EffectId.field_7377 });
        var4 = arg0.field_7384;

        let var6 = -1;
        let var7 = -1;
        this.method_5581 = (): number => {
            return var6;
        };

        this.method_5582 = (): number => {
            return var7;
        };
        let var8: {
            // 854 obf: f._kj
            getDepthTexture: () => unknown;

            // 854 obf: f._fpv
            getColorTexture: () => unknown;

            // 854 obf: f._qcr
            incRefCount: () => void;

            // 854 obf: f._qcs
            decRefCount: () => void;
        } | null = null;
        let var9: {
            // 854 obf: f._qcr
            incRefCount: () => void;

            // 854 obf: f._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var10: {
            // 854 obf: f._qcr
            incRefCount: () => void;

            // 854 obf: f._fpv
            getColorTexture: () => Texture2D;
        } | null = null;
        let var11: unknown = undefined;
        const var12 = new Float32Array(1);
        var12[0] = 1e4;
        const var13 = new Float32Array(4);
        var13[0] = 2e3;
        var13[1] = 8e3;
        var13[2] = 2e3;
        var13[3] = 8e3;
        this.method_5583 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.getDepthTexture();
            if (var1 === undefined) {
                var1 = var8.getColorTexture();
            }
            return var1;
        };

        this.method_5584 = () => {
            return var8;
        };

        this.method_5585 = (): number => {
            return var12[0];
        };

        this.method_5586 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_5587 = (): number => {
            return var13[0];
        };

        this.method_5588 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_5589 = (): number => {
            return var13[1];
        };

        this.method_5590 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_5591 = (): number => {
            return var13[2];
        };

        this.method_5592 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_5593 = (): number => {
            return var13[3];
        };

        this.method_5594 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_5595 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_5522 = () => {
            return var19.isEnabled(EffectType.DEPTH_OF_FIELD);
        };

        this.method_5523 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.DEPTH_OF_FIELD);
            } else {
                var19.disable(EffectType.DEPTH_OF_FIELD);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
        };

        const method_8051 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3_2 = var8 === null || var9 === null || var10 === null;
            if (var6 !== var1 || var7 !== var2) {
                var6 = var1;
                var7 = var2;
                var3_2 = true;
            }
            if (var3_2) {
                this.disableInner();
                if (var4.isDepthTextureSupported()) {
                    var19.enable(EffectType.field_7200);
                } else {
                    var19.disable(EffectType.field_7200);
                }
                var8 = var4.method_5515(var6, var7, true, false, false) as {
                    // 854 obf: f._kj
                    getDepthTexture: () => unknown;

                    // 854 obf: f._fpv
                    getColorTexture: () => unknown;

                    // 854 obf: f._qcr
                    incRefCount: () => void;

                    // 854 obf: f._qcs
                    decRefCount: () => void;
                } | null;
                var8!.incRefCount();
                var9 = var4.method_5515(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 854 obf: f._qcr
                    incRefCount: () => void;

                    // 854 obf: f._fpv
                    getColorTexture: () => unknown;
                } | null;
                var9!.incRefCount();
                var10 = var4.method_5515(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 854 obf: f._qcr
                    incRefCount: () => void;

                    // 854 obf: f._fpv
                    getColorTexture: () => Texture2D;
                } | null;
                var10!.incRefCount();
                var14 = mat4_.ortho(0, var6, 0, var7, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var4);
                }
                (var16.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var16.set)(0, 0, var6, var7);
            }
        };

        this.method_5506 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1980 ');
            }
            method_8051(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.setViewport(0, 0, var6, var7);
            var4.gl.clearColor(1, 1, 1, 1);
            var4.gl.clear(var4.gl.COLOR_BUFFER_BIT | var4.gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_7500;
            if (var4.isDepthTextureSupported()) {
                var4.gl.colorMask(false, false, false, false);
            }
        };

        this.method_5508 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1981 ');
            }
            if (var4.isDepthTextureSupported()) {
                var4.gl.colorMask(true, true, true, true);
            }
            var4.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var8 !== null) {
                var8.decRefCount();
                var8 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_5524 = (): void => {
            var18 = false;
        };

        this.perform = function perform(arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown): void {
            var4.enableDepth();
            method_8052(arg0, var9, 1 / arg0.getWidth(), 0);
            method_8052(
                var9!.getColorTexture() as Texture2D,
                var10,
                0,
                1 / (var9!.getColorTexture() as { getHeight: () => number }).getHeight()
            );
            (method_8053 as ((arg0_2: typeof arg0, arg1_2: Texture2D, arg2: unknown, arg3: typeof arg1) => void) & typeof method_8053)(
                arg0,
                var10!.getColorTexture(),
                this.method_5583(),
                arg1
            );
            var4.disableDepth();
        };

        method_8052 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7364.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_7413, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5488(ShaderElement.uColorTexture.id)!, var2);
            var4.gl.uniform2f(var1.method_5488(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_8054 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_8054)(var1, arg1, var14);
            var4.method_5516();
        };

        method_8053 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7377.id, var19);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_7413, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5488(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_7414, arg1.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5488(ShaderElement.uWobbleTexture.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.COLOUR_REMAP_1, arg2.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5488(ShaderElement.sColourRemapTex1.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    var4.gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof var4.gl.uniformMatrix4fv
                )(var1.method_5488(ShaderElement.field_7217.id)!, false, var11);
            }
            var4.gl.uniform1f(var1.method_5488(ShaderElement.field_7301.id)!, var12[0]);
            var4.gl.uniform4f(var1.method_5488(ShaderElement.field_7302.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_8054 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_8054)(var1, arg3, var14);
            var4.method_5516();
        };

        const method_8054 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var4.bindOnscreenFramebuffer(
                arg1 as {
                    getDepthTexture: () => unknown;
                    getColorTexture: () => unknown;
                    incRefCount: () => void;
                    decRefCount: () => void;
                } | null
            );
            const var1 = var4.getCanvasWidth();
            const var2 = var4.getCanvasHeight();
            var4.setViewport(0, 0, var1, var2);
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
                    (var17.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var17.set)(
                        arg4[0],
                        arg4[1],
                        arg4[2],
                        arg4[3]
                    );
                }
                var17.bind();
                arg2 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var4.setBlendState(false);
            var4.gl.uniformMatrix4fv(arg0.method_5488(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var4.gl.FLOAT, false, 16, 0);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var4.gl.FLOAT, false, 16, 8);
            var4.gl.drawElements(var4.gl.TRIANGLES, 6, var4.gl.UNSIGNED_SHORT, 0);
        };
    }
}
