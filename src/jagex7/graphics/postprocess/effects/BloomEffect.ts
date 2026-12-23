// 858 f.dfa, g.fea, bootstrap.rz (module 109)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../runetek7/RT7Core';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { Effect, type EffectTransition, type EffectParameters } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { BloomQuality } from './BloomQuality';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class BloomEffect extends Effect {
    private readonly gl: typeof RT7Core;

    private currentTime = 0;

    private readonly defaultSettings = [1, 1, 1];
    private readonly transition: EffectTransition = {
        current: this.defaultSettings,
        startTime: -1,
        start: this.defaultSettings,
        endTime: -1,
        target: this.defaultSettings
    };
    private readonly resolutionScales = [
        [0.5, 0.25, 0.125, 0.125],
        [0.5, 0, 0.25, 0.25],
        [1, 0.5, 0.5, 0.5],
        [1, 1, 1, 1],
        [1, 1, 1, 1]
    ];

    private width = -1;
    private height = -1;
    private quality = BloomQuality.ULTRA$0;
    private customResolution = false;
    private brightPassBuffer: Framebuffer | null = null;
    private downsampleBuffer: Framebuffer | null = null;
    private horizontalBlurBuffer: Framebuffer | null = null;
    private verticalBlurBuffer: Framebuffer | null = null;
    private buffersDirty = false;
    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;
    private viewportQuad: ScreenQuad | undefined;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member502
        });
        this.gl = options.rt7Core;
    }

    setQuality(quality: number) {
        this.buffersDirty = true;
        this.quality = quality;
    }

    isCustomResolution(H?: number) {
        return this.customResolution;
    }

    setCustomResolution(enabled: boolean) {
        this.buffersDirty = true;
        this.customResolution = enabled;
    }

    getResolutionScales(H?: number) {
        return this.resolutionScales[4];
    }

    setResolutionScales(scales: number[]) {
        this.buffersDirty = true;
        this.resolutionScales[4] = scales;
    }

    getBrightPassTexture() {
        if (this.brightPassBuffer !== null) {
            return this.brightPassBuffer.getColorTexture();
        } else {
            return null;
        }
    }

    getDownsampleTexture() {
        if (this.downsampleBuffer !== null) {
            return this.downsampleBuffer.getColorTexture();
        } else {
            return null;
        }
    }

    getHorizontalBlurTexture() {
        if (this.horizontalBlurBuffer !== null) {
            return this.horizontalBlurBuffer.getColorTexture();
        } else {
            return null;
        }
    }

    getVerticalBlurTexture() {
        if (this.verticalBlurBuffer !== null) {
            return this.verticalBlurBuffer.getColorTexture();
        } else {
            return null;
        }
    }

    setBloom(values: number[], duration: number) {
        this.setTransition(this.transition, values.slice(0), duration);
    }

    mainLogic(time: number) {
        this.currentTime = time;
        this.updateTransition(this.transition, this.currentTime);
    }

    enableInner() {}

    disableInner() {
        this.width = this.height = -1;
        if (this.brightPassBuffer !== null) {
            this.brightPassBuffer.decRefCount();
            this.brightPassBuffer = null;
        }
        if (this.downsampleBuffer !== null) {
            this.downsampleBuffer.decRefCount();
            this.downsampleBuffer = null;
        }
        if (this.horizontalBlurBuffer !== null) {
            this.horizontalBlurBuffer.decRefCount();
            this.horizontalBlurBuffer = null;
        }
        if (this.verticalBlurBuffer !== null) {
            this.verticalBlurBuffer.decRefCount();
            this.verticalBlurBuffer = null;
        }
        if (this.screenQuad !== undefined) {
            this.screenQuad.member497();
            this.screenQuad = undefined;
        }
        if (this.viewportQuad !== undefined) {
            this.viewportQuad.member497();
            this.viewportQuad = undefined;
        }
    }

    clearInner() {}

    member583() {}

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, sourceRect?: NumericArray, destinationRect?: NumericArray) {
        const width = sourceTexture.getWidth();
        const height = sourceTexture.getHeight();
        this.ensureBuffers(width, height);
        this.gl.enableDepth();
        this.extractHighlights(sourceTexture, this.brightPassBuffer);
        let M: Framebuffer | null;
        if (this.quality === BloomQuality.LOW || this.quality === BloomQuality.HIGH) {
            this.downsample(
                this.brightPassBuffer.getColorTexture(),
                this.downsampleBuffer,
                1 / this.brightPassBuffer.getColorTexture().getWidth(),
                1 / this.brightPassBuffer.getColorTexture().getHeight()
            );
            M = this.downsampleBuffer;
        } else {
            M = this.brightPassBuffer;
        }
        this.blur(M.getColorTexture(), this.horizontalBlurBuffer, 1 / M.getColorTexture().getWidth(), 0);
        this.blur(
            this.horizontalBlurBuffer.getColorTexture(),
            this.verticalBlurBuffer,
            0,
            1 / this.horizontalBlurBuffer.getColorTexture().getWidth()
        );
        this.composite(this.verticalBlurBuffer.getColorTexture(), sourceTexture, destination, sourceRect, destinationRect);
        this.gl.disableDepth();
    }

    private setTransition(state: EffectTransition, target: number[], duration: number) {
        if (duration < 1) {
            state.current = target;
            state.endTime = -1;
            state.startTime = -1;
            state.start = target;
            state.target = target;
        } else {
            state.start = state.current.slice(0);
            state.startTime = this.currentTime;
            state.target = target;
            state.endTime = this.currentTime + duration;
        }
    }

    private updateTransition(state: EffectTransition, time: number) {
        if (state.endTime >= time) {
            const I = (time - state.startTime) / (state.endTime - state.startTime);
            for (let H = 0; H < state.start.length; H++) {
                state.current[H] = state.start[H] + I * (state.target[H] - state.start[H]);
            }
            return true;
        } else {
            return false;
        }
    }

    private ensureBuffers(targetWidth: number, targetHeight: number) {
        const I = targetWidth;
        const H = targetHeight;
        const L = this.width !== I || this.height !== H;
        if (L || this.buffersDirty) {
            this.disableInner();
            this.width = I;
            this.height = H;
            this.buffersDirty = false;
            let K = undefined;
            if (this.customResolution) {
                K = this.resolutionScales[4];
            } else if (this.quality === BloomQuality.LOW) {
                K = this.resolutionScales[0];
            } else if (this.quality === BloomQuality.MEDIUM) {
                K = this.resolutionScales[1];
            } else if (this.quality === BloomQuality.HIGH) {
                K = this.resolutionScales[2];
            } else if (this.quality === BloomQuality.ULTRA$0) {
                K = this.resolutionScales[3];
            }
            this.brightPassBuffer = this.gl.createTexture(this.width * K[0], this.height * K[0], false, false, true);
            this.brightPassBuffer.incRefCount();
            if (this.quality === BloomQuality.LOW || this.quality === BloomQuality.HIGH) {
                this.downsampleBuffer = this.gl.createTexture(this.width * K[1], this.height * K[1], false, false, false);
                this.downsampleBuffer.incRefCount();
            }
            this.horizontalBlurBuffer = this.gl.createTexture(this.width * K[2], this.height * K[2], false, false, false);
            this.horizontalBlurBuffer.incRefCount();
            this.verticalBlurBuffer = this.gl.createTexture(this.width * K[3], this.height * K[3], false, false, false);
            this.verticalBlurBuffer.incRefCount();
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.gl);
            }
            this.screenQuad.set(0, 0, this.width, this.height);
        }
    }

    private extractHighlights(sourceTexture: Texture2D, destination: Framebuffer) {
        const program = ShaderManager.getShader(ShaderType.member398.id, undefined);
        ShaderManager.bindShader(program, true);
        const K = this.gl.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), K);
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member191.id), this.transition.current[0]);
        this.drawQuad(program, destination, this.projectionMatrix);
        this.gl.member587();
    }

    private downsample(sourceTexture: Texture2D, destination: Framebuffer, texelX: number, texelY: number) {
        const program = ShaderManager.getShader(ShaderType.member400.id, undefined);
        ShaderManager.bindShader(program, true);
        const L = this.gl.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), L);
        this.gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), texelX, texelY);
        this.drawQuad(program, destination, this.projectionMatrix);
        this.gl.member587();
    }

    private blur(sourceTexture: Texture2D, destination: Framebuffer, stepX: number, stepY: number) {
        let shader: GLProgram;
        if (this.quality === BloomQuality.HIGH || this.quality === BloomQuality.ULTRA$0) {
            shader = ShaderManager.getShader(ShaderType.member397.id, undefined);
        } else {
            shader = ShaderManager.getShader(ShaderType.member396.id, undefined);
        }
        ShaderManager.bindShader(shader, true);
        const L = this.gl.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(shader.getUniformLocation(ShaderElement.uColorTexture.id), L);
        this.gl.gl.uniform2f(shader.getUniformLocation(ShaderElement.uTextureStep.id), stepX, stepY);
        this.drawQuad(shader, destination, this.projectionMatrix);
        this.gl.member587();
    }

    private composite(
        bloomTexture: Texture2D,
        sceneTexture: Texture2D,
        destination: Framebuffer,
        sourceRect?: NumericArray,
        destinationRect?: NumericArray
    ) {
        const program = ShaderManager.getShader(ShaderType.member399.id, undefined);
        ShaderManager.bindShader(program, true);
        let M = this.gl.bindTexture(TextureUnits.member539, bloomTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), M);
        M = this.gl.bindTexture(TextureUnits.member540, sceneTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), M);
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member193.id), this.transition.current[1]);
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member194.id), this.transition.current[2]);
        this.drawQuad(program, destination, this.projectionMatrix, sourceRect, destinationRect);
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
            const O = this.width;
            const H = this.height;
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);

            if (sourceRect !== undefined && (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== O || sourceRect[3] !== H)) {
                sourceRect[1] = H - (sourceRect[1] + sourceRect[3]);
                const T = sourceRect[0] / O;
                const S = sourceRect[1] / H;
                const R = (sourceRect[0] + sourceRect[2]) / O;
                const P = (sourceRect[1] + sourceRect[3]) / H;
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], T, S, R, P);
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
