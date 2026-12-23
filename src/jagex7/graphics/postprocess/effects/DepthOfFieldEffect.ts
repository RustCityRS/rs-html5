// 858 f.dgs, g.eyj, bootstrap.wr (module 98)
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../../runetek7/RT7Core';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import { Effect, type EffectParameters, type EffectContext } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class DepthOfFieldEffect extends Effect {
    private readonly gl: typeof RT7Core;

    private currentTime = 0;
    private width = -1;
    private height = -1;
    private depthBuffer: Framebuffer | null = null;
    private horizontalBlurBuffer: Framebuffer | null = null;
    private verticalBlurBuffer: Framebuffer | null = null;
    private inverseProjection: Float32Array | undefined;

    private readonly focusDistance = new Float32Array(1);
    private readonly blurDistances = new Float32Array(4);

    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;
    private viewportQuad: ScreenQuad | undefined;
    private renderingDepth = false;

    private readonly shaderFeatures = new EffectList([]);

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member416
        });
        this.gl = options.rt7Core;
        this.focusDistance[0] = 10000;
        this.blurDistances[0] = 2000;
        this.blurDistances[1] = 8000;
        this.blurDistances[2] = 2000;
        this.blurDistances[3] = 8000;
    }

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, _source?: NumericArray, _dest?: NumericArray) {
        this.gl.enableDepth();
        this.blur(sourceTexture, this.horizontalBlurBuffer, 1 / sourceTexture.getWidth(), 0);
        this.blur(
            this.horizontalBlurBuffer.getColorTexture(),
            this.verticalBlurBuffer,
            0,
            1 / this.horizontalBlurBuffer.getColorTexture().getHeight()
        );
        this.composite(sourceTexture, this.verticalBlurBuffer.getColorTexture(), this.getDepthTexture(), destination);
        this.gl.disableDepth();
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }

    getDepthTexture() {
        if (this.depthBuffer === null) {
            return null;
        }
        let depthTexture = this.depthBuffer.getDepthTexture();
        if (depthTexture === undefined) {
            depthTexture = this.depthBuffer.getColorTexture();
        }
        return depthTexture;
    }

    getDepthBuffer() {
        return this.depthBuffer;
    }

    getFocusDistance() {
        return this.focusDistance[0];
    }

    setFocusDistance(distance: number) {
        this.focusDistance[0] = distance;
    }

    getNearBlurStart() {
        return this.blurDistances[0];
    }

    setNearBlurStart(distance: number) {
        this.blurDistances[0] = distance;
    }

    getNearBlurRange() {
        return this.blurDistances[1];
    }

    setNearBlurRange(range: number) {
        this.blurDistances[1] = range;
    }

    getFarBlurStart() {
        return this.blurDistances[2];
    }

    setFarBlurStart(distance: number) {
        this.blurDistances[2] = distance;
    }

    getFarBlurRange() {
        return this.blurDistances[3];
    }

    setFarBlurRange(range: number) {
        this.blurDistances[3] = range;
    }

    isRenderingDepth() {
        return this.renderingDepth;
    }

    isDebugEnabled() {
        return this.shaderFeatures.isEnabled(EffectType.DEPTH_OF_FIELD);
    }

    setDebugEnabled(enabled: boolean) {
        if (enabled) {
            this.shaderFeatures.enable(EffectType.DEPTH_OF_FIELD);
        } else {
            this.shaderFeatures.disable(EffectType.DEPTH_OF_FIELD);
        }
    }

    mainLogic(time: number) {
        this.currentTime = time;
    }

    beginInner(context: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('1145 ');
        }
        this.ensureBuffers(this.gl.viewportWidth, this.gl.viewportHeight);
        this.gl.bindOnscreenFramebuffer(this.depthBuffer);
        this.gl.setViewport(0, 0, this.width, this.height);
        this.gl.gl.clearColor(1, 1, 1, 1);
        this.gl.gl.clear(this.gl.gl.COLOR_BUFFER_BIT | this.gl.gl.DEPTH_BUFFER_BIT);
        this.renderingDepth = true;
        this.inverseProjection = context.inverseProjection;
        if (this.gl.isDepthTextureSupported()) {
            this.gl.gl.colorMask(false, false, false, false);
        }
    }

    endInner(context: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('1146 ');
        }
        if (this.gl.isDepthTextureSupported()) {
            this.gl.gl.colorMask(true, true, true, true);
        }
        this.gl.bindOnscreenFramebuffer(null);
        this.renderingDepth = false;
    }

    enableInner() {}

    disableInner() {
        this.clearInner();
        if (this.depthBuffer !== null) {
            this.depthBuffer.decRefCount();
            this.depthBuffer = null;
        }
    }

    clearInner() {
        this.renderingDepth = false;
    }

    member583() {
        this.renderingDepth = false;
    }

    private ensureBuffers(targetWidth: number, targetHeight: number) {
        const C = Math.floor(targetWidth);
        const B = Math.floor(targetHeight);
        let G = this.depthBuffer === null || this.horizontalBlurBuffer === null || this.verticalBlurBuffer === null;
        if (this.width !== C || this.height !== B) {
            this.width = C;
            this.height = B;
            G = true;
        }
        if (G) {
            this.disableInner();
            if (this.gl.isDepthTextureSupported()) {
                this.shaderFeatures.enable(EffectType.member111);
            } else {
                this.shaderFeatures.disable(EffectType.member111);
            }
            this.depthBuffer = this.gl.createTexture(this.width, this.height, true, false, false);
            this.depthBuffer.incRefCount();
            this.horizontalBlurBuffer = this.gl.createTexture(this.width * 0.5, this.height * 0.5, true, false, false);
            this.horizontalBlurBuffer.incRefCount();
            this.verticalBlurBuffer = this.gl.createTexture(this.width * 0.5, this.height * 0.5, true, false, false);
            this.verticalBlurBuffer.incRefCount();
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.gl);
            }
            this.screenQuad.set(0, 0, this.width, this.height);
        }
    }

    private blur(sourceTexture: Texture2D, destination: Framebuffer, stepX: number, stepY: number) {
        const program = ShaderManager.getShader(ShaderType.member396.id, undefined);
        ShaderManager.bindShader(program, true);
        const F = this.gl.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), F);
        this.gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), stepX, stepY);
        this.drawQuad(program, destination, this.projectionMatrix);
        this.gl.member587();
    }

    private composite(sceneTexture: Texture2D, blurTexture: Texture2D, depthTexture: Texture2D, destination: Framebuffer) {
        const program = ShaderManager.getShader(ShaderType.member416.id, this.shaderFeatures);
        ShaderManager.bindShader(program, true);
        const I = this.gl.bindTexture(TextureUnits.member539, sceneTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), I);
        const F = this.gl.bindTexture(TextureUnits.member540, blurTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), F);
        const E = this.gl.bindTexture(TextureUnits.COLOUR_REMAP_1, depthTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex1.id), E);
        if (this.inverseProjection !== null && this.inverseProjection !== undefined) {
            this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.member146.id), false, this.inverseProjection);
        }
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member260.id), this.focusDistance[0]);
        this.gl.gl.uniform4f(
            program.getUniformLocation(ShaderElement.member261.id),
            this.blurDistances[0],
            this.blurDistances[1],
            this.blurDistances[2],
            this.blurDistances[3]
        );
        this.drawQuad(program, destination, this.projectionMatrix);
        this.gl.member587();
    }

    private drawQuad(
        program: GLProgram,
        destination: Framebuffer,
        projection: Float32Array<ArrayBuffer>,
        sourceRect?: NumericArray,
        destinationRect?: NumericArray
    ) {
        this.gl.bindOnscreenFramebuffer(destination);
        const canvasWidth = this.gl.getCanvasWidth();
        const canvasHeight = this.gl.getCanvasHeight();
        this.gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (destinationRect !== undefined) {
            if (this.viewportQuad === undefined) {
                this.viewportQuad = new ScreenQuad(this.gl);
            }
            const I = this.width;
            const B = this.height;
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);

            if (sourceRect !== undefined && (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== I || sourceRect[3] !== B)) {
                sourceRect[1] = B - (sourceRect[1] + sourceRect[3]);
                const N = sourceRect[0] / I;
                const M = sourceRect[1] / B;
                const L = (sourceRect[0] + sourceRect[2]) / I;
                const J = (sourceRect[1] + sourceRect[3]) / B;
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], N, M, L, J);
            } else {
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3]);
            }
            this.viewportQuad.bind();
            projection = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, this.canvasProjection);
        } else {
            this.screenQuad.bind();
        }
        this.gl.setBlendState(false);
        this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, projection);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, this.gl.gl.FLOAT, false, 16, 0);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, this.gl.gl.FLOAT, false, 16, 8);
        this.gl.gl.drawElements(this.gl.gl.TRIANGLES, 6, this.gl.gl.UNSIGNED_SHORT, 0);
    }
}
