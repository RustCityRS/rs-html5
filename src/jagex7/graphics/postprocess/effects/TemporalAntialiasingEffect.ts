// 858 f.ddh, g.exk, bootstrap.bul (module 112)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../runetek7/RT7Core';
import { Effect, type EffectTransition, type EffectParameters } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

export class TemporalAntialiasingEffect extends Effect {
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
    private previousFrame: Texture2D | null = null;
    private frameParity = true;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member407
        });
        this.renderer = options.rt7Core;
    }

    setFrameParity(parity: boolean) {
        this.frameParity = parity;
    }

    setTemporalParameters(values: number[], duration: number) {
        this.setTransition(this.transition, values.slice(0), duration);
    }

    mainLogic(time: number) {
        this.currentTime = time;
        this.updateTransition(this.transition, this.currentTime);
    }

    enableInner() {}

    disableInner() {
        this.width = this.height = -1;
        if (this.previousFrame !== null) {
            this.previousFrame.decRefCount();
            this.previousFrame = null;
        }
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
        let G: number, A: number;
        if (destination !== null) {
            G = width;
            A = height;
        } else {
            G = destinationRect[2];
            A = destinationRect[3];
        }
        this.resize(width, height);
        this.renderer.enableDepth();
        const program = ShaderManager.getShader(ShaderType.member407.id, undefined);
        ShaderManager.bindShader(program, true);
        const z = this.renderer.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.renderer.gl.TEXTURE_2D);
        this.renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), z);
        if (this.previousFrame === null) {
            this.previousFrame = sourceTexture;
            this.previousFrame.incRefCount();
        }
        const D = this.renderer.bindTexture(TextureUnits.member540, this.previousFrame.getTextureId(), this.renderer.gl.TEXTURE_2D);
        this.renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), D);
        if (this.previousFrame !== null) {
            this.previousFrame.decRefCount();
        }
        this.previousFrame = sourceTexture;
        if (this.previousFrame !== null) {
            this.previousFrame.incRefCount();
        }
        this.renderer.gl.uniform2f(program.getUniformLocation(ShaderElement.member256.id), width, height);
        this.renderer.gl.uniform2f(program.getUniformLocation(ShaderElement.member257.id), G, A);
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member258.id), this.frameParity ? 1 : -1);
        let I = 0.35;
        if (!this.frameParity) {
            I = 1 - I;
        }
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member259.id), I);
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
