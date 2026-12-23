// 858 f.dou, bootstrap.bvc (module 179)
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { ModelRaw } from '../../runetek7/model/ModelRaw';

export class CreateCube {
    private readonly vertices: NumericArray[];
    private readonly boneIds: number[];
    private readonly faces: number[][];

    private rgba: number;
    private vertexColours: number[] | undefined;

    constructor(options: { position: NumericArray; size: NumericArray; rgba: number; member2007?: number }) {
        this.rgba = options.rgba;
        let k = -1;
        if (options.member2007 !== undefined) {
            k = options.member2007;
        }
        const m = options.position[0];
        const j = options.position[1];
        const b = options.position[2];
        const d = options.size[0] / 2;
        const h = options.size[1] / 2;
        const q = options.size[2] / 2;
        this.vertices = new Array(8);
        this.boneIds = new Array(8);
        this.vertices[0] = [m - d, j - h, b - q];
        this.boneIds[0] = k;
        this.vertices[1] = [m - d, j - h, b + q];
        this.boneIds[1] = k;
        this.vertices[2] = [m + d, j - h, b + q];
        this.boneIds[2] = k;
        this.vertices[3] = [m + d, j - h, b - q];
        this.boneIds[3] = k;
        this.vertices[4] = [m - d, j + h, b - q];
        this.boneIds[4] = k;
        this.vertices[5] = [m - d, j + h, b + q];
        this.boneIds[5] = k;
        this.vertices[6] = [m + d, j + h, b + q];
        this.boneIds[6] = k;
        this.vertices[7] = [m + d, j + h, b - q];
        this.boneIds[7] = k;
        this.faces = new Array(12);
        this.faces[0] = [0, 1, 2];
        this.faces[1] = [0, 2, 3];
        this.faces[2] = [0, 7, 4];
        this.faces[3] = [0, 3, 7];
        this.faces[4] = [3, 6, 7];
        this.faces[5] = [3, 2, 6];
        this.faces[6] = [2, 5, 6];
        this.faces[7] = [2, 1, 5];
        this.faces[8] = [1, 4, 5];
        this.faces[9] = [1, 0, 4];
        this.faces[10] = [4, 6, 5];
        this.faces[11] = [4, 7, 6];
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

    getRGBA() {
        return this.rgba;
    }

    setRgba(s: number) {
        this.rgba = s;
    }

    getVertexColours() {
        return this.vertexColours;
    }

    member2006(u: boolean, y: boolean, x: boolean, v: number) {
        if (this.vertexColours === undefined) {
            this.vertexColours = new Array(8);
            for (let t = 0; t < 8; t++) {
                this.vertexColours[t] = v;
            }
            return;
        }
        let s: number;
        if (y) {
            if (u) {
                s = x ? 6 : 7;
            } else {
                s = x ? 5 : 4;
            }
        } else if (u) {
            s = x ? 2 : 3;
        } else {
            s = x ? 1 : 0;
        }
        this.vertexColours[s] = v;
    }

    getModel() {
        return new ModelRaw({
            member1880: this
        });
    }
}
