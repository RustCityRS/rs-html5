// 858 f.dvk, g.fvh, bootstrap.oy (module 187)
import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

interface BillboardSnapshot {
    member2074: number;
    member2075: Float32Array;
    member2011: number;
    member1924: number;
    member2072?: number;
    member2073?: number;
}
interface BillboardOptions {
    member2070?: BillboardType;
    vertexA?: ArrayLike<number>;
    vertexB?: ArrayLike<number>;
    vertexC?: ArrayLike<number>;
    member1924?: number;
    member2071?: number;
    member2011?: number;
    member2072?: number;
    member2073?: number;
    member680?: BillboardSnapshot;
}

export class Billboard {
    private readonly d: BillboardType | null;
    private readonly g: Float32Array | null;
    private readonly c: number | undefined;
    private readonly b: number;
    private readonly s: number | undefined;
    private readonly q: number | undefined;
    private readonly n: number = 0;
    private readonly j: number;

    constructor(options: BillboardOptions) {
        if (
            options.member2070 !== undefined &&
            options.vertexA !== undefined &&
            options.vertexB !== undefined &&
            options.vertexC !== undefined &&
            options.member1924 !== undefined &&
            options.member2071 !== undefined
        ) {
            this.d = options.member2070;
            this.g = new Float32Array(3);
            vec3.add(options.vertexA, options.vertexB, this.g);
            vec3.add(this.g, options.vertexC, this.g);
            vec3.scale(this.g, 1 / 3);
            this.c = options.member2011;
            this.b = options.member1924;
            this.s = options.member2072;
            this.q = options.member2073;
            this.n = options.member2071;
            this.j = this.b;
        } else if (options.member680 !== undefined) {
            this.d = BillboardManager.member1719(options.member680.member2074);
            this.g = options.member680.member2075;
            this.c = options.member680.member2011 === -1 ? undefined : options.member680.member2011;
            this.b = options.member680.member1924;
            this.s = options.member680.member2072;
            this.q = options.member680.member2073;
            this.j = this.b;
        } else {
            throw new Error('881 ');
        }
    }

    member1719() {
        return this.d;
    }

    member1720() {
        return this.g;
    }

    member1722() {
        return this.c;
    }

    member1723() {
        return this.s;
    }

    member1724() {
        return this.q;
    }

    member1721() {
        return this.n;
    }

    getRGBA() {
        return this.j;
    }

    serialize() {
        return {
            member2074: this.d.getID(),
            member2075: this.g,
            member2011: this.c === undefined ? -1 : this.c,
            member1924: this.b,
            member2072: this.s,
            member2073: this.q
        };
    }
}
