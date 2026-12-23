// 858 f.eex, g.eov, bootstrap.lg (module 114)
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../RT7Core';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { Effect, type EffectParameters, type EffectContext } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';
import { mat4 } from '../../../../glMatrix/mat4';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';

interface ClearColourState {
    member979(): void;
}

export class SunLightShadows extends Effect {
    private readonly gl: typeof RT7Core;
    private readonly q: ClearColourState;

    private shadowMapResolution = 2048;
    private shadowTextureSize: number;
    private shadowMapTexture: Framebuffer | null = null;
    private h = 0.5;
    private z: number;
    private j: number;
    private c = 0.008;
    private r = 1.1;
    private g = 4;

    private readonly A = new Float32Array(4);

    private o = ShadowQuality.member892;
    private m = 2;
    private s = false;
    private e: Float32Array;
    private x: Float32Array;

    private readonly b = mat4.create();

    private d: GLProgram | null = null;
    private baseQuadBuffer: ScreenQuad | undefined;

    private readonly projection = mat4.create();

    readonly member969: number = 0;
    readonly member970: number = 1;
    readonly member971: number = 2;

    constructor(options: EffectParameters & { member953: ClearColourState }) {
        super({
            member526: EffectId.SUNLIGHT_SHADOWS
        });
        this.gl = options.rt7Core;
        this.q = options.member953;
    }

    getShadowMapResolution() {
        return this.shadowMapResolution;
    }

    member955(resolution: number) {
        this.shadowMapResolution = resolution;
        this.member956();
        this.member957();
    }

    member958(B: number) {
        this.h = B;
    }

    member959(B: number) {
        this.z = B;
    }

    member960() {
        return this.z;
    }

    member961(B: number) {
        this.j = B;
    }

    member962() {
        return this.j;
    }

    member963(B: number) {
        this.c = B;
    }

    member964(B: number) {
        this.r = B;
    }

    member965(B: number) {
        this.g = B;
    }

    member966() {
        return ShadowQuality.member892;
    }

    member967() {
        return this.o;
    }

    setQuality(B: number) {
        if (B === ShadowQuality.LOW) {
            this.member955(1024);
        } else if (B === ShadowQuality.member892 || B === ShadowQuality.HIGH) {
            this.member955(2048);
        } else if (B === ShadowQuality.MAX) {
            this.member955(4096);
        } else {
            this.o = ShadowQuality.member892;
            this.member955(2048);
        }
        this.o = B;
    }

    member972() {
        return this.m;
    }

    member973(B: number) {
        this.m = B;
    }

    member974() {
        return this.s;
    }

    member975() {
        return this.e;
    }

    member976() {
        return this.x;
    }

    geSuntLightViewMatrix() {
        return this.b;
    }

    member957() {
        if (this.shadowMapResolution !== this.shadowTextureSize) {
            this.member956();
            this.shadowTextureSize = this.shadowMapResolution;
            this.shadowMapTexture = this.gl.createTexture(this.shadowTextureSize, this.shadowTextureSize, true, false, false);
            this.shadowMapTexture.incRefCount();
        }
    }

    member956() {
        this.shadowTextureSize = -1;
        if (this.shadowMapTexture !== null) {
            this.shadowMapTexture.decRefCount();
            this.shadowMapTexture = null;
        }
    }

    enableInner() {
        this.member957();
    }

    disableInner() {
        this.member956();
        this.clearInner();
    }

    clearInner() {
        this.baseQuadBuffer?.member497();
        this.baseQuadBuffer = undefined;
        this.d = null;
    }

    member583() {
        this.d = null;
    }

    beginInner(B: EffectContext) {
        if (!this.isEnabled() || this.s) {
            throw new Error('988 ');
        }
        this.gl.disableScissorTest();
        this.gl.bindOnscreenFramebuffer(this.shadowMapTexture);
        this.gl.setViewport(0, 0, this.shadowTextureSize, this.shadowTextureSize);
        this.gl.gl.clearColor(1, 1, 1, 1);
        this.gl.gl.clear(this.gl.gl.COLOR_BUFFER_BIT | this.gl.gl.DEPTH_BUFFER_BIT);
        this.q.member979();
        this.e = B.shadowMapViewMatrix;
        this.x = B.shadowMapProjMatrix;
        mat4.multiply(this.x, this.e, this.b);
        this.s = true;
        this.gl.gl.enable(this.gl.gl.POLYGON_OFFSET_FILL);
        this.gl.gl.polygonOffset(this.r, this.g);
        this.gl.gl.enable(this.gl.gl.DEPTH_TEST);
        if (this.gl.isDepthTextureSupported()) {
            this.gl.gl.colorMask(false, false, false, false);
        }
    }

    member982(B: GLProgram) {
        if (B !== this.d) {
            const C = this.member983();
            const D = this.gl.bindTexture(TextureUnits.SHADOW_MAP, C ? C.getTextureId() : undefined, this.gl.gl.TEXTURE_2D);
            B.setUniform(ShaderElement.member166, D);
            B.setUniform(ShaderElement.member164, this.h);
            this.A[0] = this.z;
            this.A[1] = 1 / this.j;
            this.A[2] = this.c;
            this.A[3] = 1 / this.shadowMapResolution;
            B.setUniform(ShaderElement.member167, this.A);
            this.d = B;
        }
    }

    member986(B: typeof RT7Core, J: Texture2D, E: Framebuffer, C: number, H: number, I: number, G: number) {
        const program = ShaderManager.getShader(ShaderType.member410.id, undefined);
        ShaderManager.bindShader(program, true);
        const D = B.bindTexture(TextureUnits.member539, J.getTextureId(), B.gl.TEXTURE_2D);
        B.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        B.gl.uniform4f(program.getUniformLocation(ShaderElement.member222.id), H, C, I, G);
        this.drawFilterQuad(B, program, E);
        B.member587();
    }

    endInner() {
        if (!this.isEnabled() || !this.s) {
            throw new Error('989 ');
        }
        this.gl.bindOnscreenFramebuffer(null);
        this.s = false;
        if (this.gl.isDepthTextureSupported()) {
            this.gl.gl.colorMask(true, true, true, true);
        }
        this.gl.gl.enable(this.gl.gl.POLYGON_OFFSET_FILL);
        this.gl.gl.polygonOffset(0, 0);
    }

    member983() {
        if (this.shadowMapTexture === null) {
            return null;
        } else {
            let depthTexture = this.shadowMapTexture.getDepthTexture();
            if (depthTexture === undefined) {
                depthTexture = this.shadowMapTexture.getColorTexture();
            }
            return depthTexture;
        }
    }

    private drawFilterQuad(renderer: typeof RT7Core, program: GLProgram, B: Framebuffer) {
        renderer.bindOnscreenFramebuffer(B);
        const width = renderer.getCanvasWidth();
        const height = renderer.getCanvasHeight();
        renderer.setViewport(0, 0, width, height);
        this.baseQuadBuffer ??= new ScreenQuad(renderer);
        this.baseQuadBuffer.set(0, 0, width, height, 0, 0, 1, 1);
        this.baseQuadBuffer.bind();
        const Q = mat4.ortho(0, width, 0, height, 0.1, 5000, this.projection);
        renderer.setBlendState(false);
        renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, Q);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.FLOAT, false, 16, 0);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, renderer.gl.FLOAT, false, 16, 8);
        renderer.gl.drawElements(renderer.gl.TRIANGLES, 6, renderer.gl.UNSIGNED_SHORT, 0);
    }
}
