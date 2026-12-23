// 858 bootstrap.bmb (module 310)
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { ModelRaw } from '../../runetek7/model/ModelRaw';

export class CreateCylinder {
    private readonly vertices: NumericArray[];
    private readonly boneIds: number[];
    private readonly faces: number[][];

    private rgba: number;

    private readonly c: number;

    constructor(options: { member3735: number; rgba: number; member2007?: number }) {
        let q;
        let b;
        this.c = -1;
        let o = -1;
        let n = 1;
        let g;
        let s;
        n = options.member3735;
        this.rgba = options.rgba;
        if (options.member2007 !== undefined) {
            o = options.member2007;
        }
        g = new Array(n);
        s = new Array(n);
        this.m(s, g, n);
        this.vertices = new Array(n * 2);
        this.boneIds = new Array(n * 2);
        for (let i = 0; i < n; i++) {
            q = g[i];
            b = s[i];
            this.vertices[i] = [q, +0.5, b];
            this.boneIds[i] = o;
        }
        for (let i = 0; i < n; i++) {
            q = g[i];
            b = s[i];
            this.vertices[i + n] = [q, -0.5, b];
            this.boneIds[i + n] = o;
        }
        this.faces = new Array(n * 2);
        for (let i = 0; i < n; i++) {
            let d = i + 1;
            if (d > n - 1) {
                d = 0;
            }
            this.faces[i * 2 + 0] = [i + n, i, d];
            let e = i + n + 1;
            if (e > n * 2 - 1) {
                e *= 0.5;
            }
            this.faces[i * 2 + 1] = [d, e, i + n];
        }
    }

    getVertices() {
        return this.vertices;
    }

    getBoneIds() {
        return this.boneIds;
    }

    getFaces() {
        return this.faces;
    }

    setRgba(v: number) {
        this.rgba = v;
    }

    getRGBA() {
        return this.rgba;
    }

    getVertexColours(): undefined {
        return undefined;
    }

    member1722() {
        return this.c;
    }

    getModel() {
        return new ModelRaw({
            member1880: this
        });
    }

    private m(y: number[], z: number[], x: number) {
        for (let v = 0; v < x; v++) {
            z[v] = Math.cos((v * Math.PI * 2) / x);
            y[v] = Math.sin((v * Math.PI * 2) / x);
        }
    }
}
