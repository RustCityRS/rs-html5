// 858 f.dtk, g.ftf, bootstrap.bch (module 116)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../runetek7/RT7Core';
import { Effect, type EffectTransition, type EffectParameters } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class LevelsEffect extends Effect {
    private readonly renderer: typeof RT7Core;

    private currentTime = 0;

    private readonly defaultSettings = [1, 0, 1, 0, 1];
    private readonly transition: EffectTransition = {
        current: this.defaultSettings,
        startTime: -1,
        start: this.defaultSettings,
        endTime: -1,
        target: this.defaultSettings
    };

    private width = -1;
    private height = -1;
    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;
    private viewportQuad: ScreenQuad | undefined;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.LEVELS
        });
        this.renderer = options.rt7Core;
    }

    setLevels(values: number[], duration: number) {
        this.setTransition(this.transition, values.slice(0), duration);
    }

    mainLogic(time: number) {
        this.currentTime = time;
        this.updateTransition(this.transition, this.currentTime);
    }

    enableInner() {}

    disableInner() {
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

    isNeutralInner() {
        const u = this.transition.current;
        for (let t = 0; t < this.defaultSettings.length; t++) {
            if (u[t] !== this.defaultSettings[t]) {
                return false;
            }
        }
        return true;
    }

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, sourceRect?: NumericArray, destinationRect?: NumericArray) {
        const width = sourceTexture.getWidth();
        const height = sourceTexture.getHeight();
        this.resize(width, height);
        this.renderer.enableDepth();
        const I = this.transition.current;
        const program = ShaderManager.getShader(ShaderType.LEVELS.id, undefined);
        ShaderManager.bindShader(program, true);
        const v = this.renderer.bindTexture(TextureUnits.member539, sourceTexture.getTextureId(), this.renderer.gl.TEXTURE_2D);
        this.renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), v);
        this.renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member195.id), I[0]);
        this.renderer.gl.uniform4f(program.getUniformLocation(ShaderElement.member196.id), I[1], I[2], I[3], I[4]);
        this.renderer.bindOnscreenFramebuffer(destination);
        const canvasWidth = this.renderer.getCanvasWidth();
        const canvasHeight = this.renderer.getCanvasHeight();
        this.renderer.setViewport(0, 0, canvasWidth, canvasHeight);
        let B = this.projectionMatrix;
        if (destinationRect !== undefined) {
            if (this.viewportQuad === undefined) {
                this.viewportQuad = new ScreenQuad(this.renderer);
            }
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);

            if (
                sourceRect !== undefined &&
                (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== width || sourceRect[3] !== height)
            ) {
                sourceRect[1] = height - (sourceRect[1] + sourceRect[3]);
                const J = sourceRect[0] / width;
                const H = sourceRect[1] / height;
                const G = (sourceRect[0] + sourceRect[2]) / width;
                const E = (sourceRect[1] + sourceRect[3]) / height;
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], J, H, G, E);
            } else {
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3]);
            }
            this.viewportQuad.bind();
            B = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, this.canvasProjection);
        } else {
            this.screenQuad.bind();
        }
        this.renderer.setBlendState(false);
        this.renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, B);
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
            const u = (time - state.startTime) / (state.endTime - state.startTime);
            for (let t = 0; t < state.start.length; t++) {
                state.current[t] = state.start[t] + u * (state.target[t] - state.start[t]);
            }
            return true;
        } else {
            return false;
        }
    }

    private resize(targetWidth: number, targetHeight: number) {
        const u = targetWidth;
        const t = targetHeight;
        if (this.width !== u || this.height !== t) {
            this.width = u;
            this.height = t;
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.renderer);
            }
            this.screenQuad.set(0, 0, this.width, this.height);
        } else if (this.screenQuad === undefined) {
            this.screenQuad = new ScreenQuad(this.renderer);
            this.screenQuad.set(0, 0, this.width, this.height);
        }
    }
}
