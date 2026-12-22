// 858 f.dhr, g.fnq, bootstrap.beh (module 113)
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectList } from '../EffectList';
import { vec3 } from '../../../../glMatrix/vec3';
import { EffectType } from '../EffectType';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { DrawCommand } from '../../renderer/DrawCommand';
import { DrawCommandPool } from '../../renderer/DrawCommandPool';
import { DrawCommandType } from '../../renderer/DrawCommandType';
import { DrawCommandPriority } from '../../renderer/DrawCommandPriority';
export function SkyboxEffect(i) {
    let t = null;
    let gl;
    let q = 0;
    const y = {
        member931: undefined,
        member932: undefined,
        member873: -1,
        member875: -1
    };
    let j = undefined;
    if (i.rt7Core !== undefined) {
        t = Effect({
            member526: EffectId.SKYBOX
        });
        gl = i.rt7Core;
    } else {
        throw new Error('1659 ');
    }
    let v;
    let x;
    let h;
    let g, n;
    let c = mat4.create();
    let s;
    let m;
    const k = new EffectList();
    const r = vec3.create();
    t.enableInner = function () {
        if (g === undefined) {
            h = gl.gl.createBuffer();
            v = new ArrayBuffer(4 * (4 + 4 + 4 + 4 + 4 + 4 + 4 + 4));
            x = new Float32Array(v);
            g = gl.gl.createBuffer();
            let A = new ArrayBuffer(6 * 2);
            let z = new Uint16Array(A);
            z[0] = 0;
            z[1] = 1;
            z[2] = 3;
            z[3] = 1;
            z[4] = 2;
            z[5] = 3;
            gl.gl.bindBuffer(gl.gl.ELEMENT_ARRAY_BUFFER, g);
            gl.gl.bufferData(gl.gl.ELEMENT_ARRAY_BUFFER, A, gl.gl.STATIC_DRAW);
            n = gl.gl.createBuffer();
            A = new ArrayBuffer(6 * 2);
            z = new Uint16Array(A);
            z[0] = 0;
            z[1] = 3;
            z[2] = 1;
            z[3] = 1;
            z[4] = 3;
            z[5] = 2;
            gl.gl.bindBuffer(gl.gl.ELEMENT_ARRAY_BUFFER, n);
            gl.gl.bufferData(gl.gl.ELEMENT_ARRAY_BUFFER, A, gl.gl.STATIC_DRAW);
        }
    };
    const o = function (E, D) {
        const A = gl.viewportWidth;
        const C = gl.viewportHeight;
        if (A !== s || C !== m) {
            s = A;
            m = C;
            c = mat4.ortho(0, A, 0, C, 0.1, 10000, c);
        }
        const z = 1.5;
        let B = 0;
        x[B++] = 0;
        x[B++] = 0;
        E.getNearBottomRightCorner(r);
        vec3.subtract(r, D);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = -r[2];
        E.getFarBottomRightCorner(r);
        vec3.subtract(r, D);
        vec3.scale(r, z, r);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = r[2];
        x[B++] = A;
        x[B++] = 0;
        E.getNearBottomLeftCorner(r);
        vec3.subtract(r, D);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = -r[2];
        E.getFarBottomLeftCorner(r);
        vec3.subtract(r, D);
        vec3.scale(r, z, r);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = r[2];
        x[B++] = A;
        x[B++] = C;
        E.getNearTopLeftCorner(r);
        vec3.subtract(r, D);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = -r[2];
        E.getFarTopLeftCorner(r);
        vec3.subtract(r, D);
        vec3.scale(r, z, r);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = r[2];
        x[B++] = 0;
        x[B++] = C;
        E.getNearTopRightCorner(r);
        vec3.subtract(r, D);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = -r[2];
        E.getFarTopRightCorner(r);
        vec3.subtract(r, D);
        vec3.scale(r, z, r);
        x[B++] = r[0];
        x[B++] = r[1];
        x[B++] = r[2];
        gl.gl.bindBuffer(gl.gl.ARRAY_BUFFER, h);
        gl.gl.bufferData(gl.gl.ARRAY_BUFFER, v, gl.gl.DYNAMIC_DRAW);
    };
    t.getShader = function (z) {
        k.reset();
        if (z) {
            k.enable(EffectType.LIGHT_SCATTERING);
        }
        return ShaderManager.getShader(ShaderType.SKYBOX.id, k);
    };
    t.perform = function (effects, J, z, E) {
        const effect = effects.getEffect(EffectId.LIGHT_SCATTERING);
        const F = effect.isEnabled();
        const A = d();
        let H = y.member931,
            G = y.member932;
        if (j !== undefined) {
            H = G = j;
        }
        if (H === undefined && G === undefined) {
            return;
        }
        o(J, z);
        const program = this.getShader(F);
        ShaderManager.bindShader(program, true);
        gl.disableDepthMask();
        gl.setBlendState(A > 0 && (H === undefined || G === undefined));
        gl.gl.bindBuffer(gl.gl.ARRAY_BUFFER, h);
        if (E) {
            gl.gl.bindBuffer(gl.gl.ELEMENT_ARRAY_BUFFER, n);
        } else {
            gl.gl.bindBuffer(gl.gl.ELEMENT_ARRAY_BUFFER, g);
        }
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, c);
        if (H !== undefined) {
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member204.id), true);
            var B = gl.bindTexture(TextureUnits.member544, H.getTextureId(), gl.gl.TEXTURE_CUBE_MAP);
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member201.id), B);
        } else {
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member204.id), false);
        }
        if (G !== undefined) {
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member205.id), true);
            var B = gl.bindTexture(TextureUnits.member545, G.getTextureId(), gl.gl.TEXTURE_CUBE_MAP);
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member202.id), B);
        } else {
            gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member205.id), false);
        }
        if (F && effect !== undefined) {
            effect.bind(program);
        }
        if (effects !== undefined) {
            effects.member943(program);
        }
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member203.id), d());
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 32, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member264.id), 3, gl.gl.FLOAT, true, 32, 8);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member265.id), 3, gl.gl.FLOAT, true, 32, 20);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
        gl.enableDepthMask();
        gl.member587();
    };
    t.clearInner = function () {};
    t.member583 = function () {};
    var d = function () {
        if (y.member873 < 0) {
            return 0;
        }
        return (q - y.member873) / (y.member875 - y.member873);
    };
    t.member945 = function (A, z) {
        if (z < 1) {
            if (y.member931 !== undefined) {
                y.member931.decRefCount();
            }
            y.member931 = A;
            if (y.member931 !== undefined) {
                y.member931.incRefCount();
            }
            if (y.member932 !== undefined) {
                y.member932.decRefCount();
            }
            y.member932 = undefined;
            y.member873 = y.member875 = -1;
        } else {
            if (y.member932 !== undefined) {
                if (y.member931 !== undefined) {
                    y.member931.decRefCount();
                }
                y.member931 = y.member932;
            }
            y.member932 = A;
            if (y.member932 !== undefined) {
                y.member932.incRefCount();
            }
            y.member873 = q;
            y.member875 = q + z;
        }
    };
    t.member946 = function (z) {
        j = z;
    };
    t.mainLogic = function (z) {
        q = z;
        if (y.member875 > 0 && q >= y.member875) {
            y.member875 = y.member873 = -1;
            if (y.member931 !== undefined) {
                y.member931.decRefCount();
            }
            y.member931 = y.member932;
            y.member932 = undefined;
        }
    };
    class SkyboxEffectPartSkyboxDrawCommand extends DrawCommand {
        declare member951: { perform(view: unknown, target: unknown, source: unknown, destination: unknown): void };
        declare member947: any;
        declare member948: any;
        declare member949: any;
        declare viewTransforms: any;
        constructor() {
            super();
            this.member947 = undefined;
            this.member948 = undefined;
            this.member949 = undefined;
            this.viewTransforms = undefined;
        }
        execute() {
            this.member951.perform(this.viewTransforms, this.member947, this.member948, this.member949);
        }
    }
    const createDrawCommand = function () {
        return new SkyboxEffectPartSkyboxDrawCommand();
    };
    t.gatherDrawCommands = function (drawQueue, viewTransforms, D, A, z) {
        const C = DrawCommandPool.allocate(DrawCommandType.SKYBOX, createDrawCommand);
        C.member951 = t;
        C.priority = DrawCommandPriority.SKYBOX;
        C.member947 = D;
        C.member948 = A;
        C.member949 = z;
        C.viewTransforms = viewTransforms;
        drawQueue.append(C);
    };
    i = undefined;
    return t;
}
