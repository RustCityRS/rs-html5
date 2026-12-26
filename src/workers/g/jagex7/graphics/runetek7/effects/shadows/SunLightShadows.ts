import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectState } from '../EffectState';
import { mat4_ } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';

// 780 obf: g.eov.a
// 780 obf: g.eov
export class SunLightShadows extends Effect {
    // 780 obf: g._gbv
    readonly getShadowMapResolution: () => number;

    // 780 obf: g._gbx
    readonly method_6349: (arg0: number) => void;

    // 780 obf: g._gby
    readonly method_6350: (arg0: number) => void;

    // 780 obf: g._gbz
    readonly method_6351: (arg0: number) => void;

    // 780 obf: g._gcb
    readonly method_6352: () => number;

    // 780 obf: g._gcd
    readonly method_6353: (arg0: number) => void;

    // 780 obf: g._gce
    readonly method_6354: () => number;

    // 780 obf: g._gcg
    readonly method_6355: (arg0: number) => void;

    // 780 obf: g._gch
    readonly method_6356: (arg0: number) => void;

    // 780 obf: g._gcj
    readonly method_6357: (arg0: number) => void;

    // 780 obf: g._gck
    readonly method_6358: () => number;

    // 780 obf: g._gcm
    readonly method_6359: () => number;

    // 780 obf: g._gco
    readonly method_6342: (arg0: number) => void;

    // 780 obf: g._gcq
    readonly field_8526: number;

    // 780 obf: g._gcr
    readonly field_8527: number;

    // 780 obf: g._gcs
    readonly field_8528: number;

    // 780 obf: g._gct
    readonly method_6360: () => number;

    // 780 obf: g._gcu
    readonly method_6361: (arg0: number) => void;

    // 780 obf: g._gcv
    readonly method_6362: () => boolean;

    // 780 obf: g._gcx
    readonly method_6363: () => unknown;

    // 780 obf: g._gcz
    readonly method_6364: () => unknown;

    // 780 obf: g._gda
    readonly geSuntLightViewMatrix: () => Float32Array;

    // 780 obf: g._gdb
    readonly method_6365: () => void;

    // 780 obf: g._gdc
    readonly method_6366: () => void;

    // 780 obf: g._efk
    override readonly enableInner: () => void;

    // 780 obf: g._efm
    override readonly disableInner: () => void;

    // 780 obf: g._cjr
    override readonly clearInner: () => void;

    // 780 obf: g._cjs
    readonly method_6305: () => void;

    // 780 obf: g._efo
    override readonly method_6298: (arg0: {
        // 780 obf: g._gde
        shadowMapViewMatrix: unknown;
        // 780 obf: g._gdf
        shadowMapProjMatrix: Float32Array | number[];
    }) => void;

    // 780 obf: g._gdg
    readonly method_6367: (arg0: GLProgram) => void;

    // 780 obf: g._gdk
    readonly method_6368: (
        arg0: {
            // 780 obf: g.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 780 obf: g.gl
            gl: WebGLRenderingContext;

            // 780 obf: g._dle
            method_6309: () => void;

            // 780 obf: g._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 780 obf: g._bff
            getCanvasWidth: () => number;

            // 780 obf: g._bfh
            getCanvasHeight: () => number;

            // 780 obf: g._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: g._dkc
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 780 obf: g._gbs
            getTextureId: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 780 obf: g._efq
    override readonly method_6300: () => void;

    // 780 obf: g._gdm
    readonly method_6369: () => unknown;

    // 780 obf: g.eov.<init>
    constructor(arg0: {
        // 780 obf: g._bi
        field_8362: {
            method_6207: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            disableScissorTest: () => void;
            bindOnscreenFramebuffer: (
                arg0: {
                    incRefCount: () => void;
                    decRefCount: () => void;
                    getDepthTexture: () => unknown;
                    getColorTexture: () => unknown;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            isDepthTextureSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        };
        // 780 obf: g._gbu
        field_8525: EffectState;
    }) {
        if (arg0.field_8362 === undefined) {
            throw new Error('2503 ');
        }

        let var2: typeof arg0.field_8362;
        let var3: EffectState;
        super({ field_8504: EffectId.SUNLIGHT_SHADOWS });
        const var1 = this;
        var2 = arg0.field_8362;
        var3 = arg0.field_8525;

        let var4 = 2048;
        this.getShadowMapResolution = (): number => {
            return var4;
        };

        this.method_6349 = function method_6881(arg0: number): void {
            var4 = arg0;
            this.method_6366();
            this.method_6365();
        };
        let var5: number;
        let var6: {
            // 780 obf: g._qcr
            incRefCount: () => void;

            // 780 obf: g._qcs
            decRefCount: () => void;

            // 780 obf: g._kj
            getDepthTexture: () => unknown;

            // 780 obf: g._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var7 = 0.5;
        this.method_6350 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_6351 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_6352 = (): number => {
            return var8;
        };
        let var9: number;
        this.method_6353 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_6354 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_6355 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_6356 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_6357 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_6358 = (): number => {
            return ShadowQuality.field_8387;
        };
        let var14 = ShadowQuality.field_8387;
        this.method_6359 = (): number => var14;

        this.method_6342 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_6349(1024);
            } else if (selector === ShadowQuality.field_8387 || selector === ShadowQuality.HIGH) {
                this.method_6349(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { ULTRA$1: number }).ULTRA$1) {
                this.method_6349(4096);
            } else {
                var14 = ShadowQuality.field_8387;
                this.method_6349(2048);
            }
            var14 = arg0;
        };
        this.field_8526 = 0;
        this.field_8527 = 1;
        this.field_8528 = 2;
        let var15 = this.field_8528;
        this.method_6360 = (): number => {
            return var15;
        };

        this.method_6361 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_6362 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_6363 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_6364 = () => {
            return var18;
        };
        const var19 = mat4_.create();
        this.geSuntLightViewMatrix = () => var19;
        let var20: GLProgram | null = null;
        this.method_6365 = function method_6882(): void {
            if (var4 !== var5) {
                this.method_6366();
                var5 = var4;
                var6 = var2.method_6207(var5, var5, true, false, false) as {
                    // 780 obf: g._qcr
                    incRefCount: () => void;

                    // 780 obf: g._qcs
                    decRefCount: () => void;

                    // 780 obf: g._kj
                    getDepthTexture: () => unknown;

                    // 780 obf: g._fpv
                    getColorTexture: () => unknown;
                } | null;
                var6!.incRefCount();
            }
        };

        this.method_6366 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.decRefCount();
                var6 = null;
            }
        };

        this.enableInner = function enableInner(): void {
            this.method_6365();
        };

        this.disableInner = function disableInner(): void {
            this.method_6366();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4_.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.method_6308();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_6305 = (): void => {
            var20 = null;
        };

        this.method_6298 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('2504 ');
            }
            var2.disableScissorTest();
            var2.bindOnscreenFramebuffer(var6);
            var2.setViewport(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_6370();
            var17 = arg0.shadowMapViewMatrix;
            var18 = arg0.shadowMapProjMatrix;
            (
                mat4_.multiply as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4_.multiply
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.isDepthTextureSupported()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_6367 = function method_6883(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_6369();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly textureUnit: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.SHADOW_MAP, var1 ? (var1 as { getTextureId: () => unknown }).getTextureId() : undefined, var2.gl.TEXTURE_2D);
                arg0.setUniform(ShaderElement.field_8215, var2_2);
                arg0.setUniform(ShaderElement.field_8214, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.setUniform(ShaderElement.field_8216, var13);
                var20 = arg0;
            }
        };

        const method_7886 = (
            arg0: {
                // 780 obf: g._dld
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 780 obf: g._bff
                getCanvasWidth: () => number;

                // 780 obf: g._bfh
                getCanvasHeight: () => number;

                // 780 obf: g._dkr
                setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 780 obf: g._dkc
                setBlendState: (arg0: boolean) => void;
                // 780 obf: g.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.setViewport(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_6257(ShaderElement.uProjectionMatrix.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_6368 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8496.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_8358, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_6257(ShaderElement.uColorTexture.id)!, var2);
            arg0.gl.uniform4f(var1.method_6257(ShaderElement.field_8255.id)!, arg4, arg3, arg5, arg6);
            method_7886(arg0, var1, arg2);
            arg0.method_6309();
        };

        this.method_6300 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('2505 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.isDepthTextureSupported()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_6369 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.getDepthTexture();
                if (var1 === undefined) {
                    var1 = var6.getColorTexture();
                }
                return var1;
            }
        };
    }
}
