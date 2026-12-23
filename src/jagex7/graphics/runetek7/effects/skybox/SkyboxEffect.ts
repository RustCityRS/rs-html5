// 858 f.dhr, g.fnq, bootstrap.beh (module 113)
import type { DrawableQueueManager } from '../../renderer/DrawableQueueManager';
import type { TextureCube } from '../../../../hal/render/textures/TextureCube';
import type { RT7Core } from '../../RT7Core';
import type { EffectState } from '../EffectState';
import type { Frustum } from '../../../../math/primitives/Frustum';
import { Effect, type EffectParameters } from '../Effect';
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

export class SkyboxEffect extends Effect {
    private readonly gl: typeof RT7Core;

    private q = 0;

    private readonly y: { member931: TextureCube | undefined; member932: TextureCube | undefined; member873: number; member875: number } = {
        member931: undefined,
        member932: undefined,
        member873: -1,
        member875: -1
    };

    private j: TextureCube | undefined;
    private v: ArrayBuffer;
    private x: Float32Array<ArrayBuffer>;
    private h: WebGLBuffer | null;
    private g: WebGLBuffer | null;
    private n: WebGLBuffer | null;
    private c = mat4.create();
    private s: number;
    private m: number;

    private readonly k = new EffectList();
    private readonly r = vec3.create();

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.SKYBOX
        });
        this.gl = options.rt7Core;
    }

    enableInner() {
        if (this.g === undefined) {
            this.h = this.gl.gl.createBuffer();
            this.v = new ArrayBuffer(4 * (4 + 4 + 4 + 4 + 4 + 4 + 4 + 4));
            this.x = new Float32Array(this.v);
            this.g = this.gl.gl.createBuffer();
            let A = new ArrayBuffer(6 * 2);
            let z = new Uint16Array(A);
            z[0] = 0;
            z[1] = 1;
            z[2] = 3;
            z[3] = 1;
            z[4] = 2;
            z[5] = 3;
            this.gl.gl.bindBuffer(this.gl.gl.ELEMENT_ARRAY_BUFFER, this.g);
            this.gl.gl.bufferData(this.gl.gl.ELEMENT_ARRAY_BUFFER, A, this.gl.gl.STATIC_DRAW);
            this.n = this.gl.gl.createBuffer();
            A = new ArrayBuffer(6 * 2);
            z = new Uint16Array(A);
            z[0] = 0;
            z[1] = 3;
            z[2] = 1;
            z[3] = 1;
            z[4] = 3;
            z[5] = 2;
            this.gl.gl.bindBuffer(this.gl.gl.ELEMENT_ARRAY_BUFFER, this.n);
            this.gl.gl.bufferData(this.gl.gl.ELEMENT_ARRAY_BUFFER, A, this.gl.gl.STATIC_DRAW);
        }
    }

    getShader(z: boolean) {
        this.k.reset();
        if (z) {
            this.k.enable(EffectType.LIGHT_SCATTERING);
        }
        return ShaderManager.getShader(ShaderType.SKYBOX.id, this.k);
    }

    perform(effects: EffectState, frustum: Frustum, position: Float32Array, flip: boolean) {
        let B: number;

        const effect = effects.getEffect(EffectId.LIGHT_SCATTERING);
        const F = effect.isEnabled();
        const A = this.d();
        let H = this.y.member931,
            G = this.y.member932;
        if (this.j !== undefined) {
            H = G = this.j;
        }
        if (H === undefined && G === undefined) {
            return;
        }
        this.o(frustum, position);
        const program = this.getShader(F);
        ShaderManager.bindShader(program, true);
        this.gl.disableDepthMask();
        this.gl.setBlendState(A > 0 && (H === undefined || G === undefined));
        this.gl.gl.bindBuffer(this.gl.gl.ARRAY_BUFFER, this.h);
        if (flip) {
            this.gl.gl.bindBuffer(this.gl.gl.ELEMENT_ARRAY_BUFFER, this.n);
        } else {
            this.gl.gl.bindBuffer(this.gl.gl.ELEMENT_ARRAY_BUFFER, this.g);
        }
        this.gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, this.c);
        if (H !== undefined) {
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member204.id), 1);
            B = this.gl.bindTexture(TextureUnits.member544, H.getTextureId(), this.gl.gl.TEXTURE_CUBE_MAP);
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member201.id), B);
        } else {
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member204.id), 0);
        }
        if (G !== undefined) {
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member205.id), 1);
            B = this.gl.bindTexture(TextureUnits.member545, G.getTextureId(), this.gl.gl.TEXTURE_CUBE_MAP);
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member202.id), B);
        } else {
            this.gl.gl.uniform1i(program.getUniformLocation(ShaderElement.member205.id), 0);
        }
        if (F && effect !== undefined) {
            effect.bind(program);
        }
        if (effects !== undefined) {
            effects.member943(program);
        }
        this.gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member203.id), this.d());
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, this.gl.gl.FLOAT, false, 32, 0);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member264.id), 3, this.gl.gl.FLOAT, true, 32, 8);
        this.gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member265.id), 3, this.gl.gl.FLOAT, true, 32, 20);
        this.gl.gl.drawElements(this.gl.gl.TRIANGLES, 6, this.gl.gl.UNSIGNED_SHORT, 0);
        this.gl.enableDepthMask();
        this.gl.member587();
    }

    clearInner() {}

    member583() {}

    member945(A: TextureCube, z: number) {
        if (z < 1) {
            if (this.y.member931 !== undefined) {
                this.y.member931.decRefCount();
            }
            this.y.member931 = A;
            if (this.y.member931 !== undefined) {
                this.y.member931.incRefCount();
            }
            if (this.y.member932 !== undefined) {
                this.y.member932.decRefCount();
            }
            this.y.member932 = undefined;
            this.y.member873 = this.y.member875 = -1;
        } else {
            if (this.y.member932 !== undefined) {
                if (this.y.member931 !== undefined) {
                    this.y.member931.decRefCount();
                }
                this.y.member931 = this.y.member932;
            }
            this.y.member932 = A;
            if (this.y.member932 !== undefined) {
                this.y.member932.incRefCount();
            }
            this.y.member873 = this.q;
            this.y.member875 = this.q + z;
        }
    }

    member946(z: TextureCube | undefined) {
        this.j = z;
    }

    mainLogic(z: number) {
        this.q = z;
        if (this.y.member875 > 0 && this.q >= this.y.member875) {
            this.y.member875 = this.y.member873 = -1;
            if (this.y.member931 !== undefined) {
                this.y.member931.decRefCount();
            }
            this.y.member931 = this.y.member932;
            this.y.member932 = undefined;
        }
    }

    gatherDrawCommands(drawQueue: DrawableQueueManager, viewTransforms: EffectState, D: Frustum, A: Float32Array, z: boolean) {
        const C = DrawCommandPool.allocate(DrawCommandType.SKYBOX, this.createDrawCommand);
        C.member951 = this;
        C.priority = DrawCommandPriority.SKYBOX;
        C.member947 = D;
        C.member948 = A;
        C.member949 = z;
        C.viewTransforms = viewTransforms;
        drawQueue.append(C);
    }

    private o(E: Frustum, D: Float32Array) {
        const A = this.gl.viewportWidth;
        const C = this.gl.viewportHeight;
        if (A !== this.s || C !== this.m) {
            this.s = A;
            this.m = C;
            this.c = mat4.ortho(0, A, 0, C, 0.1, 10000, this.c);
        }
        const z = 1.5;
        let B = 0;
        this.x[B++] = 0;
        this.x[B++] = 0;
        E.getNearBottomRightCorner(this.r);
        vec3.subtract(this.r, D);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = -this.r[2];
        E.getFarBottomRightCorner(this.r);
        vec3.subtract(this.r, D);
        vec3.scale(this.r, z, this.r);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = this.r[2];
        this.x[B++] = A;
        this.x[B++] = 0;
        E.getNearBottomLeftCorner(this.r);
        vec3.subtract(this.r, D);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = -this.r[2];
        E.getFarBottomLeftCorner(this.r);
        vec3.subtract(this.r, D);
        vec3.scale(this.r, z, this.r);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = this.r[2];
        this.x[B++] = A;
        this.x[B++] = C;
        E.getNearTopLeftCorner(this.r);
        vec3.subtract(this.r, D);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = -this.r[2];
        E.getFarTopLeftCorner(this.r);
        vec3.subtract(this.r, D);
        vec3.scale(this.r, z, this.r);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = this.r[2];
        this.x[B++] = 0;
        this.x[B++] = C;
        E.getNearTopRightCorner(this.r);
        vec3.subtract(this.r, D);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = -this.r[2];
        E.getFarTopRightCorner(this.r);
        vec3.subtract(this.r, D);
        vec3.scale(this.r, z, this.r);
        this.x[B++] = this.r[0];
        this.x[B++] = this.r[1];
        this.x[B++] = this.r[2];
        this.gl.gl.bindBuffer(this.gl.gl.ARRAY_BUFFER, this.h);
        this.gl.gl.bufferData(this.gl.gl.ARRAY_BUFFER, this.v, this.gl.gl.DYNAMIC_DRAW);
    }

    private d() {
        if (this.y.member873 < 0) {
            return 0;
        }
        return (this.q - this.y.member873) / (this.y.member875 - this.y.member873);
    }

    private createDrawCommand() {
        return new SkyboxEffectPartSkyboxDrawCommand();
    }
}

class SkyboxEffectPartSkyboxDrawCommand extends DrawCommand {
    member951: {
        perform(effects: EffectState, frustum: Frustum, position: Float32Array, flip: boolean): void;
    };
    member947: Frustum | undefined;
    member948: Float32Array | undefined;
    member949: boolean | undefined;
    viewTransforms: EffectState | undefined;

    constructor() {
        super();
    }

    execute() {
        this.member951.perform(this.viewTransforms, this.member947, this.member948, this.member949);
    }
}
