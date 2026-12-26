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

// 854 obf: f.eex.a
// 854 obf: f.eex
export class SunLightShadows extends Effect {
    // 854 obf: f._gbv
    readonly getShadowMapResolution: () => number;

    // 854 obf: f._gbx
    readonly method_5629: (arg0: number) => void;

    // 854 obf: f._internal_gby
    readonly _internal_gby: (arg0: number) => void;

    // 854 obf: f._gbz
    readonly method_5630: (arg0: number) => void;

    // 854 obf: f._gcb
    readonly method_5631: () => number;

    // 854 obf: f._gcd
    readonly method_5632: (arg0: number) => void;

    // 854 obf: f._gce
    readonly method_5633: () => number;

    // 854 obf: f._gcg
    readonly method_5634: (arg0: number) => void;

    // 854 obf: f._gch
    readonly method_5635: (arg0: number) => void;

    // 854 obf: f._gcj
    readonly method_5636: (arg0: number) => void;

    // 854 obf: f._gck
    readonly method_5637: () => number;

    // 854 obf: f._gcm
    readonly method_5638: () => number;

    // 854 obf: f._gco
    readonly method_5622: (arg0: number) => void;

    // 854 obf: f._gcq
    readonly field_7517: number;

    // 854 obf: f._gcr
    readonly field_7518: number;

    // 854 obf: f._gcs
    readonly field_7519: number;

    // 854 obf: f._gct
    readonly method_5639: () => number;

    // 854 obf: f._gcu
    readonly method_5640: (arg0: number) => void;

    // 854 obf: f._gcv
    readonly method_5641: () => boolean;

    // 854 obf: f._gcx
    readonly method_5642: () => unknown;

    // 854 obf: f._gcz
    readonly method_5643: () => unknown;

    // 854 obf: f._gda
    readonly geSuntLightViewMatrix: () => Float32Array;

    // 854 obf: f._gdb
    readonly method_5644: () => void;

    // 854 obf: f._gdc
    readonly method_5645: () => void;

    // 854 obf: f._efk
    override readonly enableInner: () => void;

    // 854 obf: f._efm
    override readonly disableInner: () => void;

    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._efo
    override readonly method_5506: (arg0: {
        // 854 obf: f._gde
        shadowMapViewMatrix: unknown;
        // 854 obf: f._gdf
        shadowMapProjMatrix: Float32Array | number[];
    }) => void;

    // 854 obf: f._gdg
    readonly method_5646: (arg0: GLProgram) => void;

    // 854 obf: f._gdk
    readonly method_5647: (
        arg0: {
            // 854 obf: f.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 854 obf: f.gl
            gl: WebGLRenderingContext;

            // 854 obf: f._dle
            method_5516: () => void;

            // 854 obf: f._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 854 obf: f._bff
            getCanvasWidth: () => number;

            // 854 obf: f._bfh
            getCanvasHeight: () => number;

            // 854 obf: f._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: f._dkc
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 854 obf: f._gbs
            getTextureId: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 854 obf: f._efq
    override readonly method_5508: () => void;

    // 854 obf: f._gdm
    readonly method_5648: () => unknown;

    // 854 obf: f.eex.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: {
            method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        // 854 obf: f._gbu
        field_7516: EffectState;
    }) {
        if (arg0.field_7384 === undefined) {
            throw new Error('1779 ');
        }

        let var2: typeof arg0.field_7384;
        let var3: EffectState;
        super({ field_7406: EffectId.SUNLIGHT_SHADOWS });
        const var1 = this;
        var2 = arg0.field_7384;
        var3 = arg0.field_7516;

        let var4 = 2048;
        this.getShadowMapResolution = (): number => {
            return var4;
        };

        this.method_5629 = function method_6188(arg0: number): void {
            var4 = arg0;
            this.method_5645();
            this.method_5644();
        };
        let var5: number;
        let var6: {
            // 854 obf: f._qcr
            incRefCount: () => void;

            // 854 obf: f._qcs
            decRefCount: () => void;

            // 854 obf: f._kj
            getDepthTexture: () => unknown;

            // 854 obf: f._fpv
            getColorTexture: () => unknown;
        } | null = null;
        let var7 = 0.5;
        this._internal_gby = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_5630 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_5631 = (): number => {
            return var8;
        };
        let var9: number;
        this.method_5632 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_5633 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_5634 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_5635 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_5636 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_5637 = (): number => {
            return ShadowQuality.field_7506;
        };
        let var14 = ShadowQuality.field_7506;
        this.method_5638 = (): number => var14;

        this.method_5622 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_5629(1024);
            } else if (selector === ShadowQuality.field_7506 || selector === ShadowQuality.HIGH) {
                this.method_5629(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { ULTRA$1: number }).ULTRA$1) {
                this.method_5629(4096);
            } else {
                var14 = ShadowQuality.field_7506;
                this.method_5629(2048);
            }
            var14 = arg0;
        };
        this.field_7517 = 0;
        this.field_7518 = 1;
        this.field_7519 = 2;
        let var15 = this.field_7519;
        this.method_5639 = (): number => {
            return var15;
        };

        this.method_5640 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_5641 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_5642 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_5643 = () => {
            return var18;
        };
        const var19 = mat4_.create();
        this.geSuntLightViewMatrix = () => var19;
        let var20: GLProgram | null = null;
        this.method_5644 = function method_6189(): void {
            if (var4 !== var5) {
                this.method_5645();
                var5 = var4;
                var6 = var2.method_5515(var5, var5, true, false, false) as {
                    // 854 obf: f._qcr
                    incRefCount: () => void;

                    // 854 obf: f._qcs
                    decRefCount: () => void;

                    // 854 obf: f._kj
                    getDepthTexture: () => unknown;

                    // 854 obf: f._fpv
                    getColorTexture: () => unknown;
                } | null;
                var6!.incRefCount();
            }
        };

        this.method_5645 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.decRefCount();
                var6 = null;
            }
        };

        this.enableInner = function enableInner(): void {
            this.method_5644();
        };

        this.disableInner = function disableInner(): void {
            this.method_5645();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4_.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.method_5502();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_5524 = (): void => {
            var20 = null;
        };

        this.method_5506 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('1780 ');
            }
            var2.disableScissorTest();
            var2.bindOnscreenFramebuffer(var6);
            var2.setViewport(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_5649();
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

        this.method_5646 = function method_6190(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_5648();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly textureUnit: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.SHADOW_MAP, var1 ? (var1 as { getTextureId: () => unknown }).getTextureId() : undefined, var2.gl.TEXTURE_2D);
                arg0.setUniform(ShaderElement.field_7227, var2_2);
                arg0.setUniform(ShaderElement.field_7226, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.setUniform(ShaderElement.field_7228, var13);
                var20 = arg0;
            }
        };

        const method_8076 = (
            arg0: {
                // 854 obf: f._dld
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 854 obf: f._bff
                getCanvasWidth: () => number;

                // 854 obf: f._bfh
                getCanvasHeight: () => number;

                // 854 obf: f._dkr
                setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 854 obf: f._dkc
                setBlendState: (arg0: boolean) => void;
                // 854 obf: f.gl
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
            arg0.gl.uniformMatrix4fv(arg1.method_5488(ShaderElement.uProjectionMatrix.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_5647 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7375.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_7413, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_5488(ShaderElement.uColorTexture.id)!, var2);
            arg0.gl.uniform4f(var1.method_5488(ShaderElement.field_7267.id)!, arg4, arg3, arg5, arg6);
            method_8076(arg0, var1, arg2);
            arg0.method_5516();
        };

        this.method_5508 = (): void => {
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

        this.method_5648 = () => {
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
