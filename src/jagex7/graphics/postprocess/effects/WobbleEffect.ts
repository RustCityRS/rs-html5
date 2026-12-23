// 858 f.ecn, g.ffy, bootstrap.bai (module 77)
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

export class WobbleEffect extends Effect {
    private readonly gl: typeof RT7Core;

    private currentTime = 0;
    private width = -1;
    private height = -1;
    private wobbleBuffer: Framebuffer | null = null;
    private projectionMatrix: Float32Array<ArrayBuffer> | null = null;

    private readonly canvasProjection: null = null;

    private screenQuad: ScreenQuad | undefined;
    private viewportQuad: ScreenQuad | undefined;
    private renderingWobble = false;

    private readonly shaderFeatures = new EffectList([]);

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member117
        });
        this.gl = options.rt7Core;
    }

    perform(sourceTexture: Texture2D, destination: Framebuffer | null, _source?: NumericArray, _dest?: NumericArray) {
        this.gl.enableDepth();
        this.composite(sourceTexture, this.getWobbleTexture(), destination);
        this.gl.disableDepth();
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }

    getWobbleTexture() {
        if (this.wobbleBuffer === null) {
            return null;
        }
        return this.wobbleBuffer.getColorTexture();
    }

    getWobbleBuffer() {
        return this.wobbleBuffer;
    }

    isRenderingWobble() {
        return this.renderingWobble;
    }

    isDebugEnabled() {
        return this.shaderFeatures.isEnabled(EffectType.DEBUG_WOBBLE);
    }

    setDebugEnabled(enabled: boolean) {
        if (enabled) {
            this.shaderFeatures.enable(EffectType.DEBUG_WOBBLE);
        } else {
            this.shaderFeatures.disable(EffectType.DEBUG_WOBBLE);
        }
    }

    mainLogic(time: number) {
        this.currentTime = time;
    }

    beginInner(context: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('945 ');
        }
        this.ensureBuffers(this.gl.viewportWidth, this.gl.viewportHeight);
        this.gl.bindOnscreenFramebuffer(this.wobbleBuffer);
        this.gl.setViewport(0, 0, this.width, this.height);
        this.gl.gl.clearColor(0, 0, 0, 0);
        this.gl.gl.clear(this.gl.gl.COLOR_BUFFER_BIT);
        this.gl.gl.depthFunc(this.gl.gl.LEQUAL);
        this.renderingWobble = true;
    }

    endInner(context: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('946 ');
        }
        this.gl.gl.depthFunc(this.gl.gl.LESS);
        this.gl.bindOnscreenFramebuffer(null);
        this.renderingWobble = false;
    }

    enableInner() {}

    disableInner() {
        this.clearInner();
        if (this.wobbleBuffer !== null) {
            this.wobbleBuffer.decRefCount();
            this.wobbleBuffer = null;
        }
    }

    clearInner() {
        this.renderingWobble = false;
    }

    member583() {
        this.renderingWobble = false;
    }

    private ensureBuffers(targetWidth: number, targetHeight: number) {
        const v = Math.floor(targetWidth);
        const u = Math.floor(targetHeight);
        let A = this.wobbleBuffer === null;
        if (this.width !== v || this.height !== u) {
            this.width = v;
            this.height = u;
            A = true;
        }
        if (A) {
            this.disableInner();
            this.wobbleBuffer = this.gl.createTexture(this.width, this.height, false, false, false);
            this.wobbleBuffer.incRefCount();
            this.projectionMatrix = mat4.ortho(0, this.width, 0, this.height, 0.1, 5000, this.projectionMatrix);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.gl);
            }
            this.screenQuad.set(0, 0, this.width, this.height);
        }
    }

    private composite(sceneTexture: Texture2D, wobbleTexture: Texture2D, destination: Framebuffer) {
        const program = ShaderManager.getShader(ShaderType.member117.id, this.shaderFeatures);
        ShaderManager.bindShader(program, true);
        const z = this.gl.bindTexture(TextureUnits.member539, sceneTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), z);
        const v = this.gl.bindTexture(TextureUnits.member540, wobbleTexture.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), v);
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.uTime.id), this.currentTime);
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
            const C = this.width;
            const u = this.height;
            destinationRect[1] = canvasHeight - (destinationRect[1] + destinationRect[3]);

            if (sourceRect !== undefined && (sourceRect[0] !== 0 || sourceRect[1] !== 0 || sourceRect[2] !== C || sourceRect[3] !== u)) {
                sourceRect[1] = u - (sourceRect[1] + sourceRect[3]);
                const H = sourceRect[0] / C;
                const G = sourceRect[1] / u;
                const F = (sourceRect[0] + sourceRect[2]) / C;
                const D = (sourceRect[1] + sourceRect[3]) / u;
                this.viewportQuad.set(destinationRect[0], destinationRect[1], destinationRect[2], destinationRect[3], H, G, F, D);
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
