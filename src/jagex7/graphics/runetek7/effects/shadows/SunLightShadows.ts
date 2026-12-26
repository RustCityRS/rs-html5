import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectState } from '../EffectState';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';

// 858 obf: bootstrap.lg.a
// 858 obf: bootstrap.lg
export class SunLightShadows extends Effect {
    // 858 obf: bootstrap._efi
    readonly getShadowMapResolution: () => number;

    // 858 obf: bootstrap._efj
    readonly method_206: (arg0: number) => void;

    // 858 obf: bootstrap._efl
    readonly method_207: (arg0: number) => void;

    // 858 obf: bootstrap._efn
    readonly method_208: (arg0: number) => void;

    // 858 obf: bootstrap._efo
    readonly method_209: () => number;

    // 858 obf: bootstrap._efp
    readonly method_210: (arg0: number) => void;

    // 858 obf: bootstrap._efr
    readonly method_211: () => number;

    // 858 obf: bootstrap._eft
    readonly method_212: (arg0: number) => void;

    // 858 obf: bootstrap._efu
    readonly method_213: (arg0: number) => void;

    // 858 obf: bootstrap._efw
    readonly method_214: (arg0: number) => void;

    // 858 obf: bootstrap._efx
    readonly method_215: () => number;

    // 858 obf: bootstrap._efz
    readonly method_216: () => number;

    // 858 obf: bootstrap._egb
    readonly method_217: (arg0: number) => void;

    // 858 obf: bootstrap._egf
    readonly field_351: number;

    // 858 obf: bootstrap._egg
    readonly field_352: number;

    // 858 obf: bootstrap._egh
    readonly field_353: number;

    // 858 obf: bootstrap._egi
    readonly method_218: () => number;

    // 858 obf: bootstrap._egj
    readonly method_219: (arg0: number) => void;

    // 858 obf: bootstrap._egl
    readonly method_220: () => boolean;

    // 858 obf: bootstrap._egm
    readonly method_221: () => unknown;

    // 858 obf: bootstrap._ego
    readonly method_222: () => unknown;

    // 858 obf: bootstrap._egq
    readonly geSuntLightViewMatrix: () => Float32Array;

    // 858 obf: bootstrap._egs
    readonly method_223: () => void;

    // 858 obf: bootstrap._egu
    readonly method_224: () => void;

    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._doe
    override readonly method_182: (arg0: {
        // 858 obf: bootstrap._egw
        shadowMapViewMatrix: unknown;
        // 858 obf: bootstrap._egy
        shadowMapProjMatrix: Float32Array | number[];
    }) => void;

    // 858 obf: bootstrap._egz
    readonly method_225: (arg0: GLProgram) => void;

    // 858 obf: bootstrap._ehf
    readonly method_226: (
        arg0: {
            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._mji
            method_194: () => void;

            // 858 obf: bootstrap._mjh
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 858 obf: bootstrap._mhk
            getCanvasWidth: () => number;

            // 858 obf: bootstrap._mhm
            getCanvasHeight: () => number;

            // 858 obf: bootstrap._mhu
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mht
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 858 obf: bootstrap._euj
            getTextureId: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 858 obf: bootstrap._dog
    override readonly method_184: () => void;

    // 858 obf: bootstrap._ehg
    readonly method_227: () => unknown;

    // 858 obf: bootstrap.lg.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            disableScissorTest: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            isDepthTextureSupported: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 858 obf: bootstrap._efh
        field_350: EffectState;
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('987 ');
        }

        let var2: typeof arg0.field_33;
        let var3: EffectState;
        super({ field_339: EffectId.SUNLIGHT_SHADOWS });
        const var1 = this;
        var2 = arg0.field_33;
        var3 = arg0.field_350;

        let var4 = 2048;
        this.getShadowMapResolution = (): number => var4;

        this.method_206 = function method_3001(arg0: number): void {
            var4 = arg0;
            this.method_224();
            this.method_223();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_207 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_208 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_209 = (): number => var8;
        let var9: number;
        this.method_210 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_211 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_212 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_213 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_214 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_215 = (): number => {
            return ShadowQuality.field_349;
        };
        let var14 = ShadowQuality.field_349;
        this.method_216 = (): number => var14;

        this.method_217 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_206(1024);
            } else if (selector === ShadowQuality.field_349 || selector === ShadowQuality.HIGH) {
                this.method_206(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { ULTRA$1: number }).ULTRA$1) {
                this.method_206(4096);
            } else {
                var14 = ShadowQuality.field_349;
                this.method_206(2048);
            }
            var14 = arg0;
        };
        this.field_351 = 0;
        this.field_352 = 1;
        this.field_353 = 2;
        let var15 = this.field_353;
        this.method_218 = (): number => var15;

        this.method_219 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_220 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_221 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_222 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.geSuntLightViewMatrix = () => var19;
        let var20: GLProgram | null = null;
        this.method_223 = function method_3002(): void {
            if (var4 !== var5) {
                this.method_224();
                var5 = var4;
                var6 = var2.method_193(var5, var5, true, false, false);
                var6.incRefCount();
            }
        };

        this.method_224 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.decRefCount();
                var6 = null;
            }
        };

        this.enableInner = function enableInner(): void {
            this.method_223();
        };

        this.disableInner = function disableInner(): void {
            this.method_224();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_204 = (): void => {
            var20 = null;
        };

        this.method_182 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('988 ');
            }
            var2.disableScissorTest();
            var2.bindOnscreenFramebuffer(var6);
            var2.setViewport(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_228();
            var17 = arg0.shadowMapViewMatrix;
            var18 = arg0.shadowMapProjMatrix;
            (
                mat4.multiply as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.multiply
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.isDepthTextureSupported()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_225 = function method_3003(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_227();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly textureUnit: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.SHADOW_MAP, var1 ? (var1 as { getTextureId: () => unknown }).getTextureId() : undefined, var2.gl.TEXTURE_2D);
                arg0.setUniform(ShaderElement.field_112, var2_2);
                arg0.setUniform(ShaderElement.field_111, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.setUniform(ShaderElement.field_113, var13);
                var20 = arg0;
            }
        };

        const method_6278 = (
            arg0: {
                // 858 obf: bootstrap._mjh
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 858 obf: bootstrap._mhk
                getCanvasWidth: () => number;

                // 858 obf: bootstrap._mhm
                getCanvasHeight: () => number;

                // 858 obf: bootstrap._mhu
                setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 858 obf: bootstrap._mht
                setBlendState: (arg0: boolean) => void;
                // 858 obf: bootstrap.gl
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
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_175(ShaderElement.uProjectionMatrix.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_226 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_309.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_325, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
            arg0.gl.uniform4f(var1.method_175(ShaderElement.field_152.id)!, arg4, arg3, arg5, arg6);
            method_6278(arg0, var1, arg2);
            arg0.method_194();
        };

        this.method_184 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('989 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.isDepthTextureSupported()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_227 = () => {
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
