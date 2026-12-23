// 858 f.djp, g.eps, bootstrap.bla (module 111)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../runetek7/RT7Core';
import { Effect, type EffectTransition, type EffectParameters } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { FXAAQuality } from './FXAAQuality';
import { EffectType } from '../../runetek7/effects/EffectType';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

export class FXAAEffect extends Effect {
    private readonly renderer: typeof RT7Core;

    private currentTime = 0;

    private readonly defaultSettings = [1];
    private readonly transition: EffectTransition = {
        current: this.defaultSettings,
        startTime: -1,
        start: this.defaultSettings,
        endTime: -1,
        target: this.defaultSettings
    };

    private width = -1;
    private height = -1;

    private readonly texelSize = new Float32Array(2);

    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;

    private readonly shaderFeatures = new EffectList();

    private quality = FXAAQuality.LOW;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.FXAA
        });
        this.renderer = options.rt7Core;
    }

    setQuality(quality: number) {
        this.quality = quality;
        this.shaderFeatures.reset();
        const qualityValue = this.quality;
        if (qualityValue === FXAAQuality.MEDIUM) {
            this.shaderFeatures.enable(EffectType.member119);
        } else if (qualityValue === FXAAQuality.HIGH) {
            this.shaderFeatures.enable(EffectType.member120);
        } else if (qualityValue === FXAAQuality.ULTRA$0) {
            this.shaderFeatures.enable(EffectType.member119);
            this.shaderFeatures.enable(EffectType.member120);
        }
    }

    setFxaaParameters(values: number[], duration: number) {
        this.setTransition(this.transition, values.slice(0), duration);
    }

    mainLogic(time: number) {
        this.currentTime = time;
        this.updateTransition(this.transition, this.currentTime);
    }

    enableInner() {}

    disableInner() {
        this.width = this.height = -1;
        if (this.screenQuad !== undefined) {
            this.screenQuad.member497();
            this.screenQuad = undefined;
        }
    }

    clearInner() {}

    member583() {}

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, sourceRect?: NumericArray, destinationRect?: NumericArray) {
        const width = sourceTexture.getWidth();
        const height = sourceTexture.getHeight();
        this.resize(width, height);
        this.renderer.enableDepth();
        const program = ShaderManager.getShader(ShaderType.FXAA.id, this.shaderFeatures);
        ShaderManager.bindShader(program, true);
        const D = this.renderer.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.renderer.gl.TEXTURE_2D);
        this.renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        this.renderer.gl.uniform2f(program.getUniformLocation(ShaderElement.member171.id), this.texelSize[0], this.texelSize[1]);
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member172.id), 0.75);
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member173.id), 0.166);
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member174.id), 0);
        this.drawQuad(program, destination, this.projectionMatrix, sourceRect, destinationRect);
        this.renderer.member587();
        this.renderer.disableDepth();
    }

    private setTransition(state: EffectTransition, target: number[], duration: number) {
        if (duration < 1) {
            state.current = target;
        } else {
            state.start = state.current.slice(0);
            state.startTime = this.currentTime;
            state.target = target;
            state.endTime = this.currentTime + duration;
        }
    }

    private updateTransition(state: EffectTransition, time: number) {
        if (state.endTime >= time) {
            const y = (time - state.startTime) / (state.endTime - state.startTime);
            for (let x = 0; x < state.start.length; x++) {
                state.current[x] = state.start[x] + y * (state.target[x] - state.start[x]);
            }
            return true;
        } else {
            return false;
        }
    }

    private resize(targetWidth: number, targetHeight: number) {
        const y = targetWidth;
        const x = targetHeight;
        if (this.width !== y || this.height !== x) {
            this.width = y;
            this.height = x;
            this.texelSize[0] = 1 / this.width;
            this.texelSize[1] = 1 / this.height;
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
        }
    }

    private drawQuad(
        program: GLProgram,
        destination: Framebuffer,
        projection: Float32Array<ArrayBuffer>,
        sourceRect?: NumericArray,
        destinationRect?: NumericArray
    ) {
        this.renderer.bindOnscreenFramebuffer(destination);
        const canvasWidth = this.renderer.getCanvasWidth();
        const canvasHeight = this.renderer.getCanvasHeight();
        this.renderer.setViewport(0, 0, canvasWidth, canvasHeight);
        if (this.screenQuad === undefined) {
            this.screenQuad = new ScreenQuad(this.renderer);
        }
        if (destinationRect !== undefined) {
            const D = this.width;
            const x = this.height;
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);
            if (sourceRect !== undefined && (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== D || sourceRect[3] !== x)) {
                sourceRect[1] = x - (sourceRect[1] + sourceRect[3]);
                const I = sourceRect[0] / D;
                const H = sourceRect[1] / x;
                const G = (sourceRect[0] + sourceRect[2]) / D;
                const E = (sourceRect[1] + sourceRect[3]) / x;
                this.screenQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], I, H, G, E);
            } else {
                this.screenQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3]);
            }
            projection = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, this.canvasProjection);
        } else {
            this.screenQuad.set(0, 0, this.width, this.height);
        }
        this.renderer.setBlendState(false);
        this.screenQuad.bind();
        this.renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, projection);
        this.renderer.gl.vertexAttribPointer(
            program.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            this.renderer.gl.FLOAT,
            false,
            16,
            0
        );
        this.renderer.gl.vertexAttribPointer(
            program.getAttributeLocation(ShaderElement.uTextureAtlas.id),
            2,
            this.renderer.gl.FLOAT,
            false,
            16,
            8
        );
        this.renderer.gl.drawElements(this.renderer.gl.TRIANGLES, 6, this.renderer.gl.UNSIGNED_SHORT, 0);
    }
}
