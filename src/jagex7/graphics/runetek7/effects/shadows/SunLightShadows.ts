// 858 f.eex, g.eov, bootstrap.lg (module 114)
import { BufferHeap } from '../../../../core/memory/BufferHeap';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';
import { mat4 } from '../../../../glMatrix/mat4';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
export function SunLightShadows(k) {
    let t = null;
    let gl;
    let q;
    if (k.rt7Core !== undefined) {
        t = Effect({
            member526: EffectId.SUNLIGHT_SHADOWS
        });
        gl = k.rt7Core;
        q = k.member953;
    } else {
        throw new Error('987 ');
    }
    let shadowMapResolution = 2048;
    t.getShadowMapResolution = function () {
        return shadowMapResolution;
    };
    t.member955 = function (B) {
        shadowMapResolution = B;
        this.member956();
        this.member957();
    };
    let shadowTextureSize;
    let shadowMapTexture = null;
    let h = 0.5;
    t.member958 = function (B) {
        h = B;
    };
    let z;
    t.member959 = function (B) {
        z = B;
    };
    t.member960 = function () {
        return z;
    };
    let j;
    t.member961 = function (B) {
        j = B;
    };
    t.member962 = function () {
        return j;
    };
    let c = 0.008;
    t.member963 = function (B) {
        c = B;
    };
    let r = 1.1;
    t.member964 = function (B) {
        r = B;
    };
    let g = 4;
    t.member965 = function (B) {
        g = B;
    };
    const A = new Float32Array(4);
    t.member966 = function () {
        return ShadowQuality.member892;
    };
    let o = ShadowQuality.member892;
    t.member967 = function () {
        return o;
    };
    t.member927 = function (B) {
        switch (B) {
            case ShadowQuality.LOW:
                t.member955(1024);
                break;
            case ShadowQuality.member892:
            case ShadowQuality.HIGH:
                t.member955(2048);
                break;
            case ShadowQuality.MAX:
                t.member955(4096);
                break;
            default:
                o = ShadowQuality.member892;
                t.member955(2048);
                break;
        }
        o = B;
    };
    t.member969 = 0;
    t.member970 = 1;
    t.member971 = 2;
    let m = t.member971;
    t.member972 = function () {
        return m;
    };
    t.member973 = function (B) {
        m = B;
    };
    let s = false;
    t.member974 = function () {
        return s;
    };
    let e;
    t.member975 = function () {
        return e;
    };
    let x;
    t.member976 = function () {
        return x;
    };
    const b = mat4.create();
    t.geSuntLightViewMatrix = function () {
        return b;
    };
    let d = null;
    t.member957 = function () {
        if (shadowMapResolution !== shadowTextureSize) {
            this.member956();
            shadowTextureSize = shadowMapResolution;
            shadowMapTexture = gl.createTexture(shadowTextureSize, shadowTextureSize, true, false, false);
            shadowMapTexture.incRefCount();
        }
    };
    t.member956 = function () {
        shadowTextureSize = -1;
        if (shadowMapTexture !== null) {
            shadowMapTexture.decRefCount();
            shadowMapTexture = null;
        }
    };
    t.enableInner = function () {
        this.member957();
    };
    t.disableInner = function () {
        this.member956();
        t.clearInner();
    };
    t.clearInner = function () {
        baseQuadBuffer?.member497();
        baseQuadBuffer = undefined;
        d = null;
    };
    t.member583 = function () {
        d = null;
    };
    t.member519 = function (B) {
        if (!t.isEnabled() || s) {
            throw new Error('988 ');
        }
        gl.disableScissorTest();
        gl.bindOnscreenFramebuffer(shadowMapTexture);
        gl.setViewport(0, 0, shadowTextureSize, shadowTextureSize);
        gl.gl.clearColor(1, 1, 1, 1);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT | gl.gl.DEPTH_BUFFER_BIT);
        q.member979();
        e = B.shadowMapViewMatrix;
        x = B.shadowMapProjMatrix;
        mat4.multiply(x, e, b);
        s = true;
        gl.gl.enable(gl.gl.POLYGON_OFFSET_FILL);
        gl.gl.polygonOffset(r, g);
        gl.gl.enable(gl.gl.DEPTH_TEST);
        if (gl.isDepthTextureSupported()) {
            gl.gl.colorMask(false, false, false, false);
        }
    };
    t.member982 = function (B) {
        if (B !== d) {
            const C = this.member983();
            const D = gl.bindTexture(TextureUnits.SHADOW_MAP, C ? C.getTextureId() : undefined, gl.gl.TEXTURE_2D);
            B.setUniform(ShaderElement.member166, D);
            B.setUniform(ShaderElement.member164, h);
            A[0] = z;
            A[1] = 1 / j;
            A[2] = c;
            A[3] = 1 / shadowMapResolution;
            B.setUniform(ShaderElement.member167, A);
            d = B;
        }
    };
    let baseQuadBuffer: ScreenQuad | undefined;
    const projection = mat4.create();
    const drawFilterQuad = function (renderer, program, B) {
        renderer.bindOnscreenFramebuffer(B);
        const width = renderer.getCanvasWidth();
        const height = renderer.getCanvasHeight();
        renderer.setViewport(0, 0, width, height);
        baseQuadBuffer ??= new ScreenQuad(renderer);
        baseQuadBuffer.set(0, 0, width, height, 0, 0, 1, 1);
        baseQuadBuffer.bind();
        const Q = mat4.ortho(0, width, 0, height, 0.1, 5000, projection);
        renderer.setBlendState(false);
        renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, Q);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.FLOAT, false, 16, 0);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, renderer.gl.FLOAT, false, 16, 8);
        renderer.gl.drawElements(renderer.gl.TRIANGLES, 6, renderer.gl.UNSIGNED_SHORT, 0);
    };
    t.member986 = function (B, J, E, C, H, I, G) {
        const program = ShaderManager.getShader(ShaderType.member410.id, undefined);
        ShaderManager.bindShader(program, true);
        const D = B.bindTexture(TextureUnits.member539, J.getTextureId(), B.gl.TEXTURE_2D);
        B.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        B.gl.uniform4f(program.getUniformLocation(ShaderElement.member222.id), H, C, I, G);
        drawFilterQuad(B, program, E);
        B.member587();
    };
    t.member521 = function () {
        if (!t.isEnabled() || !s) {
            throw new Error('989 ');
        }
        gl.bindOnscreenFramebuffer(null);
        s = false;
        if (gl.isDepthTextureSupported()) {
            gl.gl.colorMask(true, true, true, true);
        }
        gl.gl.enable(gl.gl.POLYGON_OFFSET_FILL);
        gl.gl.polygonOffset(0, 0);
    };
    t.member983 = function () {
        if (shadowMapTexture === null) {
            return null;
        } else {
            let depthTexture = shadowMapTexture.getDepthTexture();
            if (depthTexture === undefined) {
                depthTexture = shadowMapTexture.getColorTexture();
            }
            return depthTexture;
        }
    };
    k = undefined;
    return t;
}
