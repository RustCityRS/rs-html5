// 858 f.dgg, g.fgr, bootstrap.bva (module 97)
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { RT7Core } from '../../RT7Core';
import { mat4 } from '../../../../glMatrix/mat4';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { QuadBuffers } from '../../renderer/QuadBuffers';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';

export class CutoutEffect extends Effect {
    private readonly v: number = 20;
    private readonly gl: typeof RT7Core;
    private readonly g = new Float32Array(4);
    private readonly m = new Float32Array(4);
    private readonly x = new Float32Array(4);

    private h: number | undefined;
    private d: Framebuffer | undefined;
    private c: Framebuffer | undefined;

    private readonly b = mat4.create();
    private readonly y = mat4.create();

    private t: ReturnType<typeof QuadBuffers.member490> | undefined;
    private e: ReturnType<typeof QuadBuffers.member490> | undefined;
    private i: ReturnType<typeof QuadBuffers.member490> | undefined;
    private n: ReturnType<typeof QuadBuffers.member490>;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member102
        });
        this.gl = options.rt7Core;
    }

    member843(A: number, z: number, C: number, B: number) {
        this.m[0] = A;
        this.m[1] = z;
        this.m[2] = C;
        this.m[3] = B;
    }

    clearInner() {}

    member583() {}

    bind(z: GLProgram) {
        if (this.isEnabled()) {
            z.setUniform(ShaderElement.member217, this.m);
        } else {
            z.setUniform(ShaderElement.member217, this.g);
        }
    }

    perform(A: Texture2D, z: Framebuffer | null) {
        throw new Error('1396 ');
        const D = this.m[2] * 2 + this.v * 2;
        if (this.h !== D) {
            this.h = D;
            this.x[0] = this.h / 2;
            this.x[1] = this.h / 2;
            this.x[2] = this.m[2];
            this.x[3] = this.v / 2;
            this.d = this.gl.createTexture(this.h, this.h, false, false, false);
            this.d.incRefCount();
            this.c = this.gl.createTexture(this.h, this.h, false, false, false);
            this.c.incRefCount();
            const C = this.gl.viewportWidth;
            const B = this.gl.viewportHeight;
            mat4.ortho(0, this.h, 0, this.h, 0.1, 5000, this.b);
            mat4.ortho(0, C, 0, B, 0.1, 5000, this.y);
            const H = (this.m[0] - this.m[2] - this.v) / C;
            const G = (this.m[1] - this.m[2] - this.v) / B;
            const F = (this.m[0] + this.m[2] + this.v) / C;
            const E = (this.m[1] + this.m[2] + this.v) / B;
            this.t = QuadBuffers.member490(this.gl, 0, 0, this.h, this.h, H, G, F, E);
            this.e = QuadBuffers.member490(this.gl, 0, 0, this.h, this.h);
            this.i = QuadBuffers.member490(this.gl, 0, 0, C, B);
            this.n = QuadBuffers.member490(this.gl, this.m[0] - this.m[2] - this.v, this.m[1] - this.m[2] - this.v, this.h, this.h);
        }
        this.gl.enableDepth();
        this.k(A, this.d);
        this.r(this.d.getColorTexture(), this.c, 1 / this.h, 0);
        this.r(this.c.getColorTexture(), this.d, 0, 1 / this.h);
        this.s(this.d.getColorTexture(), A, z);
        this.gl.disableDepth();
    }

    mainLogic(z: number) {}

    private k(A: Texture2D, B: Framebuffer) {
        const shader = ShaderManager.getShader(ShaderType.member394.id, undefined);
        ShaderManager.bindShader(shader, true);
        const C = this.gl.bindTexture(TextureUnits.member539, A.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(shader.getUniformLocation(ShaderElement.uColorTexture.id), C);
        this.u(shader, B, this.b, this.t, true);
        this.gl.member587();
    }

    private r(A: Texture2D, B: Framebuffer, E: number, C: number) {
        const program = ShaderManager.getShader(ShaderType.member395.id, undefined);
        ShaderManager.bindShader(program, true);
        const D = this.gl.bindTexture(TextureUnits.member539, A.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        this.gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member218.id), E, C);
        program.setUniform(ShaderElement.member217, this.x);
        this.u(program, B, this.b, this.e, true);
        this.gl.member587();
    }

    private s(C: Texture2D, A: Texture2D, B: Framebuffer) {
        let D: number;

        const program = ShaderManager.getShader(ShaderType.member394.id, undefined);
        ShaderManager.bindShader(program, true);
        D = this.gl.bindTexture(TextureUnits.member539, A.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        this.u(program, B, this.y, this.i, false);
        this.gl.member587();
        D = this.gl.bindTexture(TextureUnits.member539, C.getTextureId(), this.gl.gl.TEXTURE_2D);
        this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        this.u(program, B, this.y, this.n, false);
        this.gl.member587();
    }

    private u(program: GLProgram, F: Framebuffer, z: Float32Array<ArrayBuffer>, E: ReturnType<typeof QuadBuffers.member490>, D: boolean) {
        this.gl.bindOnscreenFramebuffer(F);
        let width: number, height: number;
        if (F !== null) {
            width = F.getWidth();
            height = F.getHeight();
        } else {
            width = this.gl.viewportWidth;
            height = this.gl.viewportHeight;
        }
        this.gl.setViewport(0, 0, width, height);
        if (D) {
            this.gl.gl.clear(this.gl.gl.COLOR_BUFFER_BIT);
        }
        this.gl.setBlendState(false);
        this.gl.gl.bindBuffer(this.gl.gl.ARRAY_BUFFER, E.member491);
        this.gl.gl.bindBuffer(this.gl.gl.ELEMENT_ARRAY_BUFFER, E.member492);
        this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, z);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, this.gl.gl.FLOAT, false, 16, 0);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, this.gl.gl.FLOAT, false, 16, 8);
        this.gl.gl.drawElements(this.gl.gl.TRIANGLES, 6, this.gl.gl.UNSIGNED_SHORT, 0);
    }
}
