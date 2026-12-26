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

// 783 obf: e.eex.a
// 783 obf: e.eex
export class SunLightShadows extends Effect {
    // 783 obf: e._gbv
    readonly getShadowMapResolution: () => number;

    // 783 obf: e._gbx
    readonly method_5405: (arg0: number) => void;

    // 783 obf: e._gby
    readonly method_5406: (arg0: number) => void;

    // 783 obf: e._gbz
    readonly method_5407: (arg0: number) => void;

    // 783 obf: e._gcb
    readonly method_5408: () => number;

    // 783 obf: e._gcd
    readonly method_5409: (arg0: number) => void;

    // 783 obf: e._gce
    readonly method_5410: () => number;

    // 783 obf: e._gcg
    readonly method_5411: (arg0: number) => void;

    // 783 obf: e._gch
    readonly method_5412: (arg0: number) => void;

    // 783 obf: e._gcj
    readonly method_5413: (arg0: number) => void;

    // 783 obf: e._gck
    readonly method_5414: () => number;

    // 783 obf: e._gcm
    readonly method_5415: () => number;

    // 783 obf: e._gco
    readonly method_5398: (arg0: number) => void;

    // 783 obf: e._gcq
    readonly field_7205: number;

    // 783 obf: e._gcr
    readonly field_7206: number;

    // 783 obf: e._gcs
    readonly field_7207: number;

    // 783 obf: e._gct
    readonly method_5416: () => number;

    // 783 obf: e._gcu
    readonly method_5417: (arg0: number) => void;

    // 783 obf: e._gcv
    readonly method_5418: () => boolean;

    // 783 obf: e._gcx
    readonly method_5419: () => unknown;

    // 783 obf: e._gcz
    readonly method_5420: () => unknown;

    // 783 obf: e._gda
    readonly geSuntLightViewMatrix: () => Float32Array;

    // 783 obf: e._gdb
    readonly method_5421: () => void;

    // 783 obf: e._gdc
    readonly method_5422: () => void;

    // 783 obf: e._internal_efk
    override readonly enableInner: () => void;

    // 783 obf: e._efm
    override readonly disableInner: () => void;

    // 783 obf: e._cjr
    override readonly clearInner: () => void;

    // 783 obf: e._cjs
    readonly method_5302: () => void;

    // 783 obf: e._efo
    override readonly method_5284: (arg0: {
        // 783 obf: e._gde
        shadowMapViewMatrix: unknown;
        // 783 obf: e._gdf
        shadowMapProjMatrix: Float32Array | number[];
    }) => void;

    // 783 obf: e._gdg
    readonly method_5423: (arg0: GLProgram) => void;

    // 783 obf: e._gdk
    readonly method_5424: (
        arg0: {
            // 783 obf: e.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 783 obf: e.gl
            gl: WebGLRenderingContext;

            // 783 obf: e._dle
            method_5294: () => void;

            // 783 obf: e._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 783 obf: e._bff
            getCanvasWidth: () => number;

            // 783 obf: e._bfh
            getCanvasHeight: () => number;

            // 783 obf: e._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: e._dkc
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 783 obf: e._gbs
            getTextureId: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 783 obf: e._efq
    override readonly method_5286: () => void;

    // 783 obf: e._gdm
    readonly method_5425: () => unknown;

    // 783 obf: e.eex.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: {
            method_5293: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        // 783 obf: e._gbu
        field_7204: EffectState;
    }) {
        if (arg0.field_7069 === undefined) {
            throw new Error('1779 ');
        }

        let var2: typeof arg0.field_7069;
        let var3: EffectState;
        super({ field_7091: EffectId.SUNLIGHT_SHADOWS });
        const var1 = this;
        var2 = arg0.field_7069;
        var3 = arg0.field_7204;

        let var4 = 2048;
        this.getShadowMapResolution = (): number => {
            return var4;
        };

        this.method_5405 = function method_5965(arg0: number): void {
            var4 = arg0;
            this.method_5422();
            this.method_5421();
        };
        let var5: number;
        let var6: {
            // 783 obf: e._qcr
            incRefCount: () => void;

            // 783 obf: e._qcs
            decRefCount: () => void;

            // 783 obf: e._kj
            getDepthTexture: () => unknown;

            // 783 obf: e._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var7 = 0.5;
        this.method_5406 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_5407 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_5408 = (): number => {
            return var8;
        };
        let var9: number;
        this.method_5409 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_5410 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_5411 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_5412 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_5413 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_5414 = (): number => {
            return ShadowQuality.field_7194;
        };
        let var14 = ShadowQuality.field_7194;
        this.method_5415 = (): number => var14;

        this.method_5398 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_5405(1024);
            } else if (selector === ShadowQuality.field_7194 || selector === ShadowQuality.HIGH) {
                this.method_5405(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { ULTRA$1: number }).ULTRA$1) {
                this.method_5405(4096);
            } else {
                var14 = ShadowQuality.field_7194;
                this.method_5405(2048);
            }
            var14 = arg0;
        };
        this.field_7205 = 0;
        this.field_7206 = 1;
        this.field_7207 = 2;
        let var15 = this.field_7207;
        this.method_5416 = (): number => {
            return var15;
        };

        this.method_5417 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_5418 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_5419 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_5420 = () => {
            return var18;
        };
        const var19 = mat4_.create();
        this.geSuntLightViewMatrix = () => var19;
        let var20: GLProgram | null = null;
        this.method_5421 = function method_5966(): void {
            if (var4 !== var5) {
                this.method_5422();
                var5 = var4;
                var6 = var2.method_5293(var5, var5, true, false, false) as {
                    // 783 obf: e._qcr
                    incRefCount: () => void;

                    // 783 obf: e._qcs
                    decRefCount: () => void;

                    // 783 obf: e._kj
                    getDepthTexture: () => unknown;

                    // 783 obf: e._fpv
                    getColorTexture: () => unknown;
                } | null;
                var6!.incRefCount();
            }
        };

        this.method_5422 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.decRefCount();
                var6 = null;
            }
        };

        this.enableInner = function enableInner(): void {
            this.method_5421();
        };

        this.disableInner = function disableInner(): void {
            this.method_5422();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4_.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.method_5280();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_5302 = (): void => {
            var20 = null;
        };

        this.method_5284 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('1780 ');
            }
            var2.disableScissorTest();
            var2.bindOnscreenFramebuffer(var6);
            var2.setViewport(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_5426();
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

        this.method_5423 = function method_5967(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_5425();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly textureUnit: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.SHADOW_MAP, var1 ? (var1 as { getTextureId: () => unknown }).getTextureId() : undefined, var2.gl.TEXTURE_2D);
                arg0.setUniform(ShaderElement.field_6912, var2_2);
                arg0.setUniform(ShaderElement.field_6911, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.setUniform(ShaderElement.field_6913, var13);
                var20 = arg0;
            }
        };

        const method_7809 = (
            arg0: {
                // 783 obf: e._dld
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 783 obf: e._bff
                getCanvasWidth: () => number;

                // 783 obf: e._bfh
                getCanvasHeight: () => number;

                // 783 obf: e._dkr
                setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 783 obf: e._dkc
                setBlendState: (arg0: boolean) => void;
                // 783 obf: e.gl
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
            arg0.gl.uniformMatrix4fv(arg1.method_5265(ShaderElement.uProjectionMatrix.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_5424 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7060.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_7099, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_5265(ShaderElement.uColorTexture.id)!, var2);
            arg0.gl.uniform4f(var1.method_5265(ShaderElement.field_6952.id)!, arg4, arg3, arg5, arg6);
            method_7809(arg0, var1, arg2);
            arg0.method_5294();
        };

        this.method_5286 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('1781 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.isDepthTextureSupported()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_5425 = () => {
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
