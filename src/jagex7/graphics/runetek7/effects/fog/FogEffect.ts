// 858 f.ddj, g.ftv, bootstrap.wl (module 101)
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

const a = new Float32Array(3);

export class FogEffect extends Effect {
    private e = 0;

    private readonly i = new Float32Array([100000, 100000]);
    private readonly d = {
        member466: this.i,
        member873: -1,
        member874: this.i,
        member875: -1,
        member876: this.i
    };
    private readonly j = new Float32Array([0, 0, 0, 1]);
    private readonly g = {
        member466: this.j,
        member873: -1,
        member874: this.j,
        member875: -1,
        member876: this.j
    };

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member500
        });
    }

    clearInner() {
        this.member878(this.i, 0);
    }

    member583() {}

    member877() {
        return this.d.member466;
    }

    member878(q: ArrayLike<number> | 0, r: number) {
        this.k(this.d, q === 0 ? new Float32Array(0) : new Float32Array(q), r);
    }

    member879(q: ArrayLike<number>, r: number) {
        this.k(this.g, new Float32Array(q), r);
    }

    member880(r: ArrayLike<number>, q: number, s: ArrayLike<number>) {
        a[0] = r[12];
        a[1] = r[13];
        a[2] = r[14];
        mat4.multiplyVec3(s, a);
        if (-a[2] > this.d.member466[0] - q) {
            return true;
        } else {
            return false;
        }
    }

    bind(q: GLProgram) {
        if (this.isEnabled()) {
            q.setUniform(ShaderElement.uFogColour, this.g.member466);
            q.setUniform(ShaderElement.uFogNear, this.d.member466[0]);
            q.setUniform(ShaderElement.uFogFar, this.d.member466[1]);
        } else {
            q.setUniform(ShaderElement.uFogColour, this.j);
            q.setUniform(ShaderElement.uFogNear, this.i[0]);
            q.setUniform(ShaderElement.uFogFar, this.i[1]);
        }
    }

    mainLogic(q: number) {
        this.e = q;
        this.n(this.d, this.e);
        this.n(this.g, this.e);
    }

    private k(r: typeof this.d, s: Float32Array<ArrayBuffer>, q: number) {
        if (q < 1) {
            r.member466 = s;
        } else {
            r.member874 = new Float32Array(r.member466);
            r.member873 = this.e;
            r.member876 = s;
            r.member875 = this.e + q;
        }
    }

    private n(s: typeof this.d, t: number) {
        if (s.member875 >= t) {
            const r = (t - s.member873) / (s.member875 - s.member873);
            for (let q = 0; q < s.member874.length; q++) {
                s.member466[q] = s.member874[q] + r * (s.member876[q] - s.member874[q]);
            }
            return true;
        } else {
            return false;
        }
    }
}
