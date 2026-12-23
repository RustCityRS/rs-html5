// 858 f.dmf, g.fqk, bootstrap.bhu (module 100)
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

export class LightScatteringEffect extends Effect {
    private b: GLProgram | null = null;

    private readonly v = new Float32Array([0.4, 0.6588, 0.747]);

    private o: ArrayLike<number> = this.v;

    private readonly m: number = 1.5;

    private u = this.m;

    private readonly x: number = 0.3;

    private i = this.x;

    private readonly y: number = 0.0008;

    private c = this.y;

    private readonly d: number = 0.0001;

    private k = this.d;
    private t = false;

    private readonly e = new Float32Array(4);
    private readonly r = new Float32Array(3);
    private readonly q = new Float32Array(3);
    private readonly j = new Float32Array(3);
    private readonly h = new Float32Array(4);

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.LIGHT_SCATTERING
        });
    }

    enableInner() {
        this.t = false;
    }

    disableInner() {
        this.t = false;
    }

    clearInner() {
        this.member868(this.v);
        this.member869(this.m);
        this.member872(this.x);
        this.member870(this.y);
        this.member871(this.d);
        this.b = null;
    }

    member583() {
        this.t = false;
        this.b = null;
    }

    member868(z: ArrayLike<number>) {
        if (this.o != z) {
            this.o = z;
            this.t = false;
        }
    }

    member869(z: number) {
        if (this.u != z) {
            this.u = z;
            this.t = false;
        }
    }

    member872(z: number) {
        if (this.i !== z) {
            this.i = z;
            this.t = false;
        }
    }

    member870(z: number) {
        if (this.c !== z) {
            this.c = Math.max(0, z);
            this.t = false;
        }
    }

    member871(z: number) {
        if (this.k !== z) {
            this.k = Math.max(0, z);
            this.t = false;
        }
    }

    bind(B: GLProgram) {
        if (this.isEnabled() && this.b !== B) {
            const E = Math.max(0, this.c / 256);
            const z = Math.max(0, this.k / 256);
            const D = E + z;
            const C = 1 / D;
            const F = E * ((3 / (16 * Math.PI)) * C);
            const A = z * ((1 / (4 * Math.PI)) * C);
            this.e[0] = this.o[0];
            this.e[1] = this.o[1];
            this.e[2] = this.o[2];
            this.e[3] = this.u;
            B.setUniform(ShaderElement.member182, this.e);
            this.r[0] = F;
            this.r[1] = F;
            this.r[2] = F;
            B.setUniform(ShaderElement.member183, this.r);
            this.q[0] = A;
            this.q[1] = A;
            this.q[2] = A;
            B.setUniform(ShaderElement.member184, this.q);
            this.j[0] = D;
            this.j[1] = D;
            this.j[2] = D;
            B.setUniform(ShaderElement.member185, this.j);
            this.h[0] = this.i;
            this.h[1] = 1 - this.i * this.i;
            this.h[2] = 1 + this.i * this.i;
            this.h[3] = 2 * this.i;
            B.setUniform(ShaderElement.member186, this.h);
            this.b = B;
        }
    }
}
