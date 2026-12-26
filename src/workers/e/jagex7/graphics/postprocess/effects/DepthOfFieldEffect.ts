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

// 789 obf: e.dgs.a
// 789 obf: e.dgs
export class DepthOfFieldEffect extends Effect {
    // 789 obf: e._nrl
    readonly method_5441: () => number;

    // 789 obf: e._nrn
    readonly method_5442: () => number;

    // 789 obf: e._nrp
    readonly method_5443: () => unknown;

    // 789 obf: e._nrr
    readonly method_5444: () => {
        getDepthTexture: () => unknown;
        getColorTexture: () => unknown;
        incRefCount: () => void;
        decRefCount: () => void;
    } | null;

    // 789 obf: e._nrt
    readonly method_5445: () => number;

    // 789 obf: e._nru
    readonly method_5446: (arg0: number) => void;

    // 789 obf: e._nrv
    readonly method_5447: () => number;

    // 789 obf: e._nrw
    readonly method_5448: (arg0: number) => void;

    // 789 obf: e._nry
    readonly method_5449: () => number;

    // 789 obf: e._nrz
    readonly method_5450: (arg0: number) => void;

    // 789 obf: e._nsa
    readonly method_5451: () => number;

    // 789 obf: e._nsb
    readonly method_5452: (arg0: number) => void;

    // 789 obf: e._nsc
    readonly method_5453: () => number;

    // 789 obf: e._nse
    readonly method_5454: (arg0: number) => void;

    // 789 obf: e._nsf
    readonly method_5455: () => boolean;

    // 789 obf: e._ehy
    readonly method_5383: () => unknown;

    // 789 obf: e._internal_ehz
    readonly _internal_ehz: (arg0: unknown) => void;

    // 789 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 789 obf: e._efo
    override readonly method_5367: (arg0: {
        // 789 obf: e._nsg
        field_7301: unknown;
    }) => void;

    // 789 obf: e._efq
    override readonly method_5369: (arg0?: unknown) => void;

    // 789 obf: e._efk
    override readonly enableInner: () => void;

    // 789 obf: e._efm
    override readonly disableInner: () => void;

    // 789 obf: e._cjr
    override readonly clearInner: () => void;

    // 789 obf: e._cjs
    readonly method_5384: () => void;

    // 789 obf: e._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown) => void;

    // 789 obf: e.dgs.<init>
    constructor(arg0: {
        // 789 obf: e._bi
        field_7184: {
            isDepthTextureSupported: () => unknown;
            method_5376: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5377: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7184 === undefined) {
            throw new Error('1979 ');
        }

        let method_7885: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_7886: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown) => void;

        let var4: typeof arg0.field_7184;
        let var5 = 0;
        super({ field_7206: EffectId.field_7177 });
        var4 = arg0.field_7184;

        let var6 = -1;
        let var7 = -1;
        this.method_5441 = (): number => {
            return var6;
        };

        this.method_5442 = (): number => {
            return var7;
        };
        let var8: {
            // 789 obf: e._kj
            getDepthTexture: () => unknown;

            // 789 obf: e._fpv
            getColorTexture: () => unknown;

            // 789 obf: e._qcr
            incRefCount: () => void;

            // 789 obf: e._qcs
            decRefCount: () => void;
        } | null = null;
        let var9: {
            // 789 obf: e._qcr
            incRefCount: () => void;

            // 789 obf: e._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var10: {
            // 789 obf: e._qcr
            incRefCount: () => void;

            // 789 obf: e._fpv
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
        this.method_5443 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.getDepthTexture();
            if (var1 === undefined) {
                var1 = var8.getColorTexture();
            }
            return var1;
        };

        this.method_5444 = () => {
            return var8;
        };

        this.method_5445 = (): number => {
            return var12[0];
        };

        this.method_5446 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_5447 = (): number => {
            return var13[0];
        };

        this.method_5448 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_5449 = (): number => {
            return var13[1];
        };

        this.method_5450 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_5451 = (): number => {
            return var13[2];
        };

        this.method_5452 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_5453 = (): number => {
            return var13[3];
        };

        this.method_5454 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_5455 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_5383 = () => {
            return var19.isEnabled(EffectType.DEPTH_OF_FIELD);
        };

        this._internal_ehz = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.DEPTH_OF_FIELD);
            } else {
                var19.disable(EffectType.DEPTH_OF_FIELD);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7884 = (arg0: number, arg1: number, arg2?: unknown): void => {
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
                    var19.enable(EffectType.field_6999);
                } else {
                    var19.disable(EffectType.field_6999);
                }
                var8 = var4.method_5376(var6, var7, true, false, false) as {
                    // 789 obf: e._kj
                    getDepthTexture: () => unknown;

                    // 789 obf: e._fpv
                    getColorTexture: () => unknown;

                    // 789 obf: e._qcr
                    incRefCount: () => void;

                    // 789 obf: e._qcs
                    decRefCount: () => void;
                } | null;
                var8!.incRefCount();
                var9 = var4.method_5376(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 789 obf: e._qcr
                    incRefCount: () => void;

                    // 789 obf: e._fpv
                    getColorTexture: () => unknown;
                } | null;
                var9!.incRefCount();
                var10 = var4.method_5376(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 789 obf: e._qcr
                    incRefCount: () => void;

                    // 789 obf: e._fpv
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

        this.method_5367 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('1980 ');
            }
            method_7884(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.setViewport(0, 0, var6, var7);
            var4.gl.clearColor(1, 1, 1, 1);
            var4.gl.clear(var4.gl.COLOR_BUFFER_BIT | var4.gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_7301;
            if (var4.isDepthTextureSupported()) {
                var4.gl.colorMask(false, false, false, false);
            }
        };

        this.method_5369 = (arg0?: unknown): void => {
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

        this.method_5384 = (): void => {
            var18 = false;
        };

        this.perform = function perform(arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown): void {
            var4.enableDepth();
            method_7885(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7885(
                var9!.getColorTexture() as Texture2D,
                var10,
                0,
                1 / (var9!.getColorTexture() as { getHeight: () => number }).getHeight()
            );
            (method_7886 as ((arg0_2: typeof arg0, arg1_2: Texture2D, arg2: unknown, arg3: typeof arg1) => void) & typeof method_7886)(
                arg0,
                var10!.getColorTexture(),
                this.method_5443(),
                arg1
            );
            var4.disableDepth();
        };

        method_7885 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7164.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_7214, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5348(ShaderElement.uColorTexture.id)!, var2);
            var4.gl.uniform2f(var1.method_5348(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_7887 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7887)(var1, arg1, var14);
            var4.method_5377();
        };

        method_7886 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7177.id, var19);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_7214, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5348(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_7215, arg1.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5348(ShaderElement.uWobbleTexture.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.COLOUR_REMAP_1, arg2.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_5348(ShaderElement.sColourRemapTex1.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    var4.gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof var4.gl.uniformMatrix4fv
                )(var1.method_5348(ShaderElement.field_7016.id)!, false, var11);
            }
            var4.gl.uniform1f(var1.method_5348(ShaderElement.field_7100.id)!, var12[0]);
            var4.gl.uniform4f(var1.method_5348(ShaderElement.field_7101.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7887 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7887)(var1, arg3, var14);
            var4.method_5377();
        };

        const method_7887 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var4.gl.uniformMatrix4fv(arg0.method_5348(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var4.gl.FLOAT, false, 16, 0);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var4.gl.FLOAT, false, 16, 8);
            var4.gl.drawElements(var4.gl.TRIANGLES, 6, var4.gl.UNSIGNED_SHORT, 0);
        };
    }
}
