// 858 f.eao, g.fub, bootstrap.ey (module 118)
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { NumericArray } from '../../../../glMatrix/NumericArray';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../../RT7Core';
import { Effect, type EffectParameters, type EffectContext } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';
import { mat4 } from '../../../../glMatrix/mat4';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { vec3 } from '../../../../glMatrix/vec3';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

export class SSAOEffect extends Effect {
    private readonly gl: typeof RT7Core;

    private o = 0;
    private s = -1;
    private j = -1;
    private A: Framebuffer | null = null;
    private q: Framebuffer | null = null;
    private e: Framebuffer | null = null;
    private d: Framebuffer | null = null;
    private texture2D: Texture2D | null = null;
    private b: Float32Array<ArrayBuffer> | null = null;

    private readonly k: null = null;

    private screenQuad: ScreenQuad | undefined;
    private x: ScreenQuad | undefined;
    private h = false;

    private readonly c = new EffectList([]);

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member96
        });
        this.gl = options.rt7Core;
    }

    member998() {
        return this.s;
    }

    member999() {
        return this.j;
    }

    member1000() {
        if (this.A === null) {
            return null;
        }
        return this.A.getColorTexture();
    }

    member1001() {
        return this.A;
    }

    member1002() {
        if (this.q === null) {
            return null;
        }
        return this.q.getColorTexture();
    }

    member1003() {
        if (this.e === null) {
            return null;
        }
        return this.e.getColorTexture();
    }

    member1004() {
        return this.h;
    }

    isDebugEnabled() {
        return this.c.isEnabled(EffectType.member97);
    }

    setDebugEnabled(B: boolean) {
        if (B) {
            this.c.enable(EffectType.member97);
        } else {
            this.c.disable(EffectType.member97);
        }
    }

    mainLogic(B: number) {
        this.o = B;
    }

    beginInner() {
        if (!this.isEnabled()) {
            throw new Error('1205 ');
        }
        this.u(this.gl.viewportWidth, this.gl.viewportHeight);
        this.gl.bindOnscreenFramebuffer(this.A);
        this.gl.setViewport(0, 0, this.s, this.j);
        this.gl.gl.clearColor(0, 0, 0, 0);
        this.gl.gl.clear(this.gl.gl.COLOR_BUFFER_BIT);
        this.gl.gl.depthFunc(this.gl.gl.LEQUAL);
        this.h = true;
    }

    endInner(B: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('1206 ');
        }
        this.gl.gl.depthFunc(this.gl.gl.LESS);
        this.gl.bindOnscreenFramebuffer(null);
        this.h = false;
    }

    enableInner() {}

    disableInner() {
        this.clearInner();
        if (this.A !== null) {
            this.A.decRefCount();
            this.A = null;
            this.q.decRefCount();
            this.q = null;
            this.e.decRefCount();
            this.e = null;
            this.d.decRefCount();
            this.d = null;
        }
    }

    clearInner() {
        this.h = false;
    }

    member583() {
        this.h = false;
    }

    perform(C: Texture2D, D: Framebuffer | null, B?: NumericArray, E?: NumericArray) {
        this.gl.enableDepth();
        this.m(this.A.getColorTexture(), this.q);
        this.z(this.q.getColorTexture(), this.e, 1 / this.q.getColorTexture().getWidth(), 0);
        this.z(this.e.getColorTexture(), this.d, 0, 1 / this.e.getColorTexture().getHeight());
        this.i(C, this.d.getColorTexture(), D);
        this.gl.disableDepth();
    }

    private u(B: number, I: number) {
        const F = Math.floor(B);
        const C = Math.floor(I);
        let D = this.A === null || this.q === null || this.e === null || this.d === null;
        if (this.s !== F || this.j !== C) {
            this.s = F;
            this.j = C;
            D = true;
        }
        if (D) {
            this.disableInner();
            this.A = this.gl.createTexture(this.s, this.j, true, false, true);
            this.A.incRefCount();
            this.q = this.gl.createTexture(this.s, this.j, true, false, false);
            this.q.incRefCount();
            this.e = this.gl.createTexture(this.s * 0.75, this.j * 0.75, true, false, false);
            this.e.incRefCount();
            this.d = this.gl.createTexture(this.s * 0.75, this.j * 0.75, true, false, false);
            this.d.incRefCount();
            this.b = mat4.ortho(0, this.s, 0, this.j, 0.1, 5000, this.b);
            if (this.screenQuad === undefined) {
                this.screenQuad = new ScreenQuad(this.gl);
            }
            this.screenQuad.set(0, 0, this.s, this.j);
        }
        if (this.texture2D === null) {
            const J = new Uint8Array(128 * 128 * 4);
            const E = vec3.create();
            for (let G = 0; G < 128 * 128; G++) {
                E[0] = Math.random();
                E[1] = Math.random();
                E[2] = Math.random();
                vec3.normalize(E);
                J[G * 4 + 0] = E[0] * 255;
                J[G * 4 + 1] = E[1] * 255;
                J[G * 4 + 2] = E[2] * 255;
                J[G * 4 + 3] = 255;
            }
            this.texture2D = new Texture2D(this.gl, 128, 128, J.buffer, false);
            this.texture2D.uploadState(this.gl.gl.REPEAT);
        }
    }

    private m(D: Texture2D, E: Framebuffer) {
        const program = ShaderManager.getShader(ShaderType.member96.id, undefined);
        ShaderManager.bindShader(program, true);
        const G = this.gl.bindTexture(TextureUnits.member539, D.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), G);
        const C = this.gl.bindTexture(TextureUnits.member540, this.texture2D.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), C);
        const F = 1 / Math.max(D.getWidth(), D.getHeight());
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member175.id), F);
        this.y(program, E, this.b);
        this.gl.member587();
    }

    private z(C: Texture2D, D: Framebuffer, G: number, E: number) {
        const program = ShaderManager.getShader(ShaderType.member396.id, undefined);
        ShaderManager.bindShader(program, true);
        const F = this.gl.bindTexture(TextureUnits.member539, C.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), F);
        this.gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), G, E);
        this.y(program, D, this.b);
        this.gl.member587();
    }

    private i(E: Texture2D, C: Texture2D, F: Framebuffer) {
        const program = ShaderManager.getShader(ShaderType.member415.id, this.c);
        ShaderManager.bindShader(program, true);
        const G = this.gl.bindTexture(TextureUnits.member539, E.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), G);
        const D = this.gl.bindTexture(TextureUnits.member540, C.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), D);
        this.y(program, F, this.b);
        this.gl.member587();
    }

    private y(program: GLProgram, F: Framebuffer, G: Float32Array<ArrayBuffer>, K?: number[], C?: number[]) {
        this.gl.bindOnscreenFramebuffer(F);
        const canvasWidth = this.gl.getCanvasWidth();
        const canvasHeight = this.gl.getCanvasHeight();
        this.gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (C !== undefined) {
            if (this.x === undefined) {
                this.x = new ScreenQuad(this.gl);
            }
            const I = this.s;
            const B = this.j;
            C[1] = canvasHeight - (C[1] + C[3]);

            if (K !== undefined && (K[0] !== 0 || K[1] !== 0 || K[2] !== I || K[3] !== B)) {
                K[1] = B - (K[1] + K[3]);
                const N = K[0] / I;
                const M = K[1] / B;
                const L = (K[0] + K[2]) / I;
                const J = (K[1] + K[3]) / B;
                this.x.set(C[0], C[1], C[2], C[3], N, M, L, J);
            } else {
                this.x.set(C[0], C[1], C[2], C[3]);
            }
            this.x.bind();
            G = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, this.k);
        } else {
            this.screenQuad.bind();
        }
        this.gl.setBlendState(false);
        this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, G);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, this.gl.gl.FLOAT, false, 16, 0);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, this.gl.gl.FLOAT, false, 16, 8);
        this.gl.gl.drawElements(this.gl.gl.TRIANGLES, 6, this.gl.gl.UNSIGNED_SHORT, 0);
    }
}
