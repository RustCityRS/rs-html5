// 858 bootstrap.bor (module 272)
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import type { ModelParticleSource } from '../model/particles/ModelParticleSource';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleManager } from './ParticleManager';
import type { Particle } from './Particle';
import { vec3 } from '../../../glMatrix/vec3';
import { FastPool } from '../../../datastructure/FastPool';

const c = new Float32Array(3);
const d = new Float32Array(3);
interface EmitterOptions {
    member3384: ModelParticleSource;
}

export class ParticleEmitter {
    static acquire(options: EmitterOptions): ParticleEmitter {
        return pool.get(options);
    }

    readonly vertexA: Float32Array = new Float32Array(3);
    readonly vertexB: Float32Array = new Float32Array(3);
    readonly vertexC: Float32Array = new Float32Array(3);
    readonly member3364: Float32Array = new Float32Array(3);
    readonly tileNormal: Float32Array = new Float32Array(3);

    member3365: boolean = false;
    member3366: boolean = true;
    member3367: number = 0;
    member3368: number = 0;
    member3369: number = 0;
    member3370: boolean = false;
    member3371: boolean = false;

    readonly member3372 = new IndexedList<Particle>();

    member3373: boolean = true;
    member3374: ModelParticleSource | null = null;
    member3375: number = 0;
    member3376: number = 0;
    member3377: number = 0;
    member3378: number = 0;
    member3379: number = 0;
    member3380: number = -1;
    member3381: number = -1;
    member3382: boolean = false;
    member3383: ParticleEffectorTemplate[] | null = null;
    member2190: ParticleEmitterTemplate | null;

    constructor(options: EmitterOptions) {
        this.init(options);
    }

    init(g: EmitterOptions) {
        this.member3374 = g.member3384;
        this.member2190 = ParticleManager.member2030(this.member3374.getEmitterId());
        if (this.member2190 === null) {
            throw new Error('1828 ' + this.member3374.getEmitterId());
        }
        this.member3375 = this.member2190.sampleEmitRate();
        this.member3368 = Date.now() / 1000;
        const h = this.member2190.getGlobalEffectorCount();
        if (h > 0) {
            this.member3383 = new Array(h);
            for (let e = 0; e < this.member3383.length; e++) {
                this.member3383[e] = ParticleManager.member2056(this.member2190.getGlobalEffectorId(e));
            }
        }
    }

    member3385() {
        return this.member3374;
    }

    member2030() {
        return this.member2190;
    }

    member2035() {
        return this.member3364;
    }

    getParticlesValue() {
        return this.member3372;
    }

    member3387() {
        return this.member3380;
    }

    member3388() {
        return this.member3381;
    }

    member3389() {
        return this.member3382;
    }

    member3390(g: number, h: number, e: boolean) {
        this.member3380 = g;
        this.member3381 = h;
        this.member3382 = e;
    }

    member2036() {
        return this.member3383;
    }

    member3391() {
        this.member3370 = true;
    }

    destroy() {
        this.member3371 = true;
        for (let e = this.member3372.getFirst(); e !== undefined; e = this.member3372.getNext()) {
            ParticleManager.member2061(e);
        }
        this.member3365 = false;
        this.member3366 = true;
        this.member3367 = 0;
        this.member3368 = 0;
        this.member3369 = 0;
        this.member3370 = false;
        this.member3371 = false;
        this.member3372.reset();
        this.member3375 = 0;
        this.member3376 = 0;
        this.member3377 = 0;
        this.member3378 = 0;
        this.member3379 = 0;
        this.member3380 = -1;
        this.member3381 = -1;
        this.member3382 = false;
        this.member3383 = null;
        this.member3374 = null;
        this.member2190 = null;
        pool.destruct(this);
    }

    member3392(h: number) {
        for (let e = this.member3372.getFirst(); e !== undefined; e = this.member3372.getNext()) {
            const g = e.mainLogic(h);
            if (!g) {
                this.member3372.remove();
                ParticleManager.member2061(e);
            }
        }
    }

    member3393() {
        const e = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const g = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.member3377 = this.member2190.getMaxYaw() - this.member2190.getMinYaw();
        this.member3376 = e + this.member2190.getMinYaw() - this.member3377 / 2;
        this.member3379 = this.member2190.getMaxPitch() - this.member2190.getMinPitch();
        this.member3378 = g + this.member2190.getMinPitch() - this.member3379 / 2;
    }

    member3394() {
        this.member3364[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.member3364[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.member3364[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const g = vec3.subtract(this.vertexB, this.vertexA, c);
        const e = vec3.subtract(this.vertexC, this.vertexA, d);
        vec3.cross(e, g, this.tileNormal);
        vec3.normalize(this.tileNormal);
        if (this.member2190.getMaxYaw() !== 0 || this.member2190.getMaxPitch() !== 0) {
            this.member3393();
        }
        this.member3366 = false;
    }

    member3395(h: Float32Array) {
        const g = this.member3376 + this.member3377 * Math.random();
        let e = this.member3378 + this.member3379 * Math.random();
        e %= Math.PI;
        if (e > 0 && e < Math.PI / 2) {
            e += Math.PI;
        } else if (e > 1.5 * Math.PI) {
            e -= Math.PI;
        }
        h[0] = Math.sin(e) * Math.cos(g);
        h[1] = -Math.cos(e);
        h[2] = Math.sin(e) * Math.sin(g);
        vec3.normalize(h);
    }

    member3396(e: Particle) {
        const g = e.member2027();
        if (this.member2190.getMaxYaw() !== 0 || this.member2190.getMaxPitch() !== 0) {
            this.member3395(g);
        } else {
            vec3.set(this.tileNormal, g);
        }
    }

    member3397(j: Particle) {
        const position = j.getPosition();
        let i = Math.random();
        let h = Math.random();
        if (i + h > 1) {
            i = 1 - i;
            h = 1 - h;
        }
        const g = 1 - (i + h);
        position[0] = this.vertexA[0] * i + this.vertexB[0] * h + this.vertexC[0] * g;
        position[1] = this.vertexA[1] * i + this.vertexB[1] * h + this.vertexC[1] * g;
        position[2] = this.vertexA[2] * i + this.vertexB[2] * h + this.vertexC[2] * g;
    }

    member3398() {
        const h = ParticleManager.member2060();
        if (h === undefined) {
            return false;
        }
        const e = this.member2190.sampleLifetime() / 50;
        this.member3396(h);
        const m = this.member2190.sampleSpeed();
        this.member3397(h);
        const g = this.member2190.sampleSize();
        const j = this.member2190.sampleColour();
        const k = this.member2190.sampleAngularVelocity();
        const i = this.member2190.sampleAngle();
        h.fill(
            this,
            e,
            m,
            k,
            g,
            i,
            j,
            this.member2190.getColourRampDuration() !== BufferHeap.FLOAT32_MIN,
            this.member2190.getAlphaRampDuration() !== BufferHeap.FLOAT32_MIN
        );
        this.member3372.member2038(h);
        return true;
    }

    member3399(g: number) {
        this.member3375 += g * this.member2190.sampleEmitRate();
        if (this.member3375 >= 1) {
            let e = Math.floor(this.member3375);
            this.member3375 -= e;
            while (e > 0) {
                if (!this.member3398()) {
                    break;
                }
                e--;
            }
        }
    }

    mainLogic(g: boolean) {
        if (!this.member3365) {
            return false;
        }
        if (!g) {
            this.member3367++;
        }
        if (this.member3369 + 50 < this.member3367) {
            return true;
        }
        const e = Date.now() / 1000;
        const h = e - this.member3368;
        this.member3392(h);
        if (!this.member3371 && !this.member3370) {
            if (this.member3366) {
                this.member3394();
            }
            this.member3399(h);
        }
        if (!g) {
            this.member3368 = e;
        }
        return false;
    }

    member3400(h: ArrayLike<number>, g: ArrayLike<number>, e: ArrayLike<number>) {
        if (h[0] !== this.vertexA[0] || h[1] !== this.vertexA[1] || h[2] !== this.vertexA[2]) {
            this.vertexA[0] = h[0];
            this.vertexA[1] = h[1];
            this.vertexA[2] = h[2];
            this.member3366 = true;
        }
        if (g[0] !== this.vertexB[0] || g[1] !== this.vertexB[1] || g[2] !== this.vertexB[2]) {
            this.vertexB[0] = g[0];
            this.vertexB[1] = g[1];
            this.vertexB[2] = g[2];
            this.member3366 = true;
        }
        if (e[0] !== this.vertexC[0] || e[1] !== this.vertexC[1] || e[2] !== this.vertexC[2]) {
            this.vertexC[0] = e[0];
            this.vertexC[1] = e[1];
            this.vertexC[2] = e[2];
            this.member3366 = true;
        }
        this.member3365 = true;
        if (
            this.vertexA[0] === this.vertexB[0] &&
            this.vertexA[0] === this.vertexC[0] &&
            this.vertexA[1] === this.vertexB[1] &&
            this.vertexA[1] === this.vertexC[1] &&
            this.vertexA[2] === this.vertexB[2] &&
            this.vertexA[2] === this.vertexC[2]
        ) {
            this.member3371 = true;
        } else {
            this.member3371 = false;
        }
        this.member3369 = this.member3367;
    }
}
const pool = new FastPool(
    function (e: EmitterOptions) {
        return new ParticleEmitter(e);
    },
    undefined,
    function (this: ParticleEmitter, options: EmitterOptions) {
        this.init(options);
    },
    80
);
