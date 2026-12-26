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

// 783 obf: g.eyj.a
// 783 obf: g.eyj
export class DepthOfFieldEffect extends Effect {
    // 783 obf: g._nrl
    readonly method_6337: () => number;

    // 783 obf: g._nrn
    readonly method_6338: () => number;

    // 783 obf: g._nrp
    readonly method_6339: () => unknown;

    // 783 obf: g._nrr
    readonly method_6340: () => {
        getDepthTexture: () => unknown;
        getColorTexture: () => unknown;
        incRefCount: () => void;
        decRefCount: () => void;
    } | null;

    // 783 obf: g._nrt
    readonly method_6341: () => number;

    // 783 obf: g._nru
    readonly method_6342: (arg0: number) => void;

    // 783 obf: g._nrv
    readonly method_6343: () => number;

    // 783 obf: g._nrw
    readonly method_6344: (arg0: number) => void;

    // 783 obf: g._nry
    readonly method_6345: () => number;

    // 783 obf: g._nrz
    readonly method_6346: (arg0: number) => void;

    // 783 obf: g._nsa
    readonly method_6347: () => number;

    // 783 obf: g._nsb
    readonly method_6348: (arg0: number) => void;

    // 783 obf: g._nsc
    readonly method_6349: () => number;

    // 783 obf: g._nse
    readonly method_6350: (arg0: number) => void;

    // 783 obf: g._nsf
    readonly method_6351: () => boolean;

    // 783 obf: g._ehy
    readonly method_6352: () => unknown;

    // 783 obf: g._ehz
    readonly method_6353: (arg0: unknown) => void;

    // 783 obf: g._bfc
    readonly mainLogic: (arg0: number) => void;

    // 783 obf: g._efo
    override readonly method_6325: (arg0: {
        // 783 obf: g._nsg
        field_8542: unknown;
    }) => void;

    // 783 obf: g._efq
    override readonly method_6327: (arg0?: unknown) => void;

    // 783 obf: g._efk
    override readonly enableInner: () => void;

    // 783 obf: g._efm
    override readonly disableInner: () => void;

    // 783 obf: g._cjr
    override readonly clearInner: () => void;

    // 783 obf: g._cjs
    readonly method_6332: () => void;

    // 783 obf: g._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown) => void;

    // 783 obf: g.eyj.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: {
            isDepthTextureSupported: () => unknown;
            method_6234: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6336: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_8390 === undefined) {
            throw new Error('2703 ');
        }

        let method_7903: (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number) => void;
        let method_7904: (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown) => void;

        let var4: typeof arg0.field_8390;
        let var5 = 0;
        super({ field_8532: EffectId.field_8413 });
        var4 = arg0.field_8390;

        let var6 = -1;
        let var7 = -1;
        this.method_6337 = (): number => {
            return var6;
        };

        this.method_6338 = (): number => {
            return var7;
        };
        let var8: {
            // 783 obf: g._kj
            getDepthTexture: () => unknown;

            // 783 obf: g._fpv
            getColorTexture: () => unknown;

            // 783 obf: g._qcr
            incRefCount: () => void;

            // 783 obf: g._qcs
            decRefCount: () => void;
        } | null = null;
        let var9: {
            // 783 obf: g._qcr
            incRefCount: () => void;

            // 783 obf: g._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var10: {
            // 783 obf: g._qcr
            incRefCount: () => void;

            // 783 obf: g._fpv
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
        this.method_6339 = () => {
            if (var8 === null) {
                return null;
            }
            let var1 = var8.getDepthTexture();
            if (var1 === undefined) {
                var1 = var8.getColorTexture();
            }
            return var1;
        };

        this.method_6340 = () => {
            return var8;
        };

        this.method_6341 = (): number => {
            return var12[0];
        };

        this.method_6342 = (arg0: number): void => {
            var12[0] = arg0;
        };

        this.method_6343 = (): number => {
            return var13[0];
        };

        this.method_6344 = (arg0: number): void => {
            var13[0] = arg0;
        };

        this.method_6345 = (): number => {
            return var13[1];
        };

        this.method_6346 = (arg0: number): void => {
            var13[1] = arg0;
        };

        this.method_6347 = (): number => {
            return var13[2];
        };

        this.method_6348 = (arg0: number): void => {
            var13[2] = arg0;
        };

        this.method_6349 = (): number => {
            return var13[3];
        };

        this.method_6350 = (arg0: number): void => {
            var13[3] = arg0;
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_6351 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_6352 = () => {
            return var19.isEnabled(EffectType.DEPTH_OF_FIELD);
        };

        this.method_6353 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.DEPTH_OF_FIELD);
            } else {
                var19.disable(EffectType.DEPTH_OF_FIELD);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
        };

        const method_7902 = (arg0: number, arg1: number, arg2?: unknown): void => {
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
                    var19.enable(EffectType.field_8350);
                } else {
                    var19.disable(EffectType.field_8350);
                }
                var8 = var4.method_6234(var6, var7, true, false, false) as {
                    // 783 obf: g._kj
                    getDepthTexture: () => unknown;

                    // 783 obf: g._fpv
                    getColorTexture: () => unknown;

                    // 783 obf: g._qcr
                    incRefCount: () => void;

                    // 783 obf: g._qcs
                    decRefCount: () => void;
                } | null;
                var8!.incRefCount();
                var9 = var4.method_6234(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 783 obf: g._qcr
                    incRefCount: () => void;

                    // 783 obf: g._fpv
                    getColorTexture: () => unknown;
                } | null;
                var9!.incRefCount();
                var10 = var4.method_6234(var6 * 0.5, var7 * 0.5, true, false, false) as {
                    // 783 obf: g._qcr
                    incRefCount: () => void;

                    // 783 obf: g._fpv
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

        this.method_6325 = (arg0): void => {
            if (!this.isEnabled()) {
                throw new Error('2704 ');
            }
            method_7902(var4.viewportWidth, var4.viewportHeight);
            var4.bindOnscreenFramebuffer(var8);
            var4.setViewport(0, 0, var6, var7);
            var4.gl.clearColor(1, 1, 1, 1);
            var4.gl.clear(var4.gl.COLOR_BUFFER_BIT | var4.gl.DEPTH_BUFFER_BIT);
            var18 = true;
            var11 = arg0.field_8542;
            if (var4.isDepthTextureSupported()) {
                var4.gl.colorMask(false, false, false, false);
            }
        };

        this.method_6327 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2705 ');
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

        this.method_6332 = (): void => {
            var18 = false;
        };

        this.perform = function perform(arg0: Texture2D, arg1: unknown, arg2?: unknown, arg3?: unknown): void {
            var4.enableDepth();
            method_7903(arg0, var9, 1 / arg0.getWidth(), 0);
            method_7903(
                var9!.getColorTexture() as Texture2D,
                var10,
                0,
                1 / (var9!.getColorTexture() as { getHeight: () => number }).getHeight()
            );
            (method_7904 as ((arg0_2: typeof arg0, arg1_2: Texture2D, arg2: unknown, arg3: typeof arg1) => void) & typeof method_7904)(
                arg0,
                var10!.getColorTexture(),
                this.method_6339(),
                arg1
            );
            var4.disableDepth();
        };

        method_7903 = (arg0: Texture2D, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8514.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
            var4.gl.uniform2f(var1.method_6284(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_7905 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_7905)(var1, arg1, var14);
            var4.method_6336();
        };

        method_7904 = (arg0: Texture2D, arg1: Texture2D, arg2: Texture2D, arg3: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8413.id, var19);
            ShaderManager.bindShader(var1, true);
            const var2 = var4.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var4.bindTexture(TextureUnits.field_8387, arg1.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_6284(ShaderElement.uWobbleTexture.id)!, var3);
            const var4_2 = var4.bindTexture(TextureUnits.COLOUR_REMAP_1, arg2.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var1.method_6284(ShaderElement.sColourRemapTex1.id)!, var4_2);
            if (var11 !== null && var11 !== undefined) {
                (
                    var4.gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var11) => void) &
                        typeof var4.gl.uniformMatrix4fv
                )(var1.method_6284(ShaderElement.field_8232.id)!, false, var11);
            }
            var4.gl.uniform1f(var1.method_6284(ShaderElement.field_8317.id)!, var12[0]);
            var4.gl.uniform4f(var1.method_6284(ShaderElement.field_8318.id)!, var13[0], var13[1], var13[2], var13[3]);
            (method_7905 as ((arg0: {}, arg1: typeof arg3, arg2: typeof var14) => void) & typeof method_7905)(var1, arg3, var14);
            var4.method_6336();
        };

        const method_7905 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var4.gl.uniformMatrix4fv(arg0.method_6284(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var4.gl.FLOAT, false, 16, 0);
            var4.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var4.gl.FLOAT, false, 16, 8);
            var4.gl.drawElements(var4.gl.TRIANGLES, 6, var4.gl.UNSIGNED_SHORT, 0);
        };
    }
}
