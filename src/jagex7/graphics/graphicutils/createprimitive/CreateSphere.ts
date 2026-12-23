// 858 bootstrap.rj (module 311)
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { ModelRaw } from '../../runetek7/model/ModelRaw';

export class CreateSphere {
    private readonly vertices: NumericArray[];
    private readonly boneIds: number[];
    private readonly faces: number[][];

    private rgba: number;

    private readonly c: number = -1;

    constructor(options: { member3735: number; rgba: number; member2007?: number }) {
        let q = -1;
        let o = 4;
        o = options.member3735;
        this.rgba = options.rgba;
        if (options.member2007 !== undefined) {
            q = options.member2007;
        }
        this.vertices = new Array(o * o);
        this.boneIds = new Array(o * o);
        for (let h = 0; h < o; h++) {
            const e = Math.sin((h * Math.PI) / (o - 1));
            const t = Math.cos((h * Math.PI) / (o - 1));
            for (let k = 0; k < o; k++) {
                const r = Math.cos((k * Math.PI * 2) / (o - 1));
                const b = Math.sin((k * Math.PI * 2) / (o - 1));
                this.vertices[h * o + k] = [e * r, t, e * b];
                this.boneIds[h * o + k] = q;
            }
        }
        this.faces = new Array(o * (o - 1) * 2);
        for (let h = 0; h < o - 1; h++) {
            for (let k = 0; k < o; k++) {
                let d = k + 1 + o * h;
                if (d > (h + 1) * o - 1) {
                    d = h * o;
                }
                this.faces[k * 2 + 0 + o * 2 * h] = [k + (h + 1) * o, k + h * o, d];
                let g = k + (h + 1) * o + 1;
                if (g > o * 2 - 1 + h * o) {
                    g -= o;
                }
                this.faces[k * 2 + 1 + o * 2 * h] = [d, g, k + (h + 1) * o];
            }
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

    setRgba(j: number) {
        this.rgba = j;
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
}
