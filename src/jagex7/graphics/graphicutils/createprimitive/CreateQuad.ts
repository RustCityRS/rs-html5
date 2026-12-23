// 858 f.ehe, bootstrap.bag (module 189)
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { ModelRaw } from '../../runetek7/model/ModelRaw';

export class CreateQuad {
    private readonly vertices: NumericArray[];
    private readonly boneIds: number[];
    private readonly faces: number[][];
    private readonly rgba: number;

    constructor(options: {
        vertexA: NumericArray;
        vertexB: NumericArray;
        vertexC: NumericArray;
        vertexD: NumericArray;
        member2131?: NumericArray;
        member2132?: boolean;
        rgba: number;
        member2007?: number;
    }) {
        this.rgba = options.rgba;
        let d = -1;
        if (options.member2007 !== undefined) {
            d = options.member2007;
        }
        if (options.member2131 !== undefined) {
            this.boneIds = new Array(4);
            this.boneIds[0] = options.member2131[0];
            this.boneIds[1] = options.member2131[1];
            this.boneIds[2] = options.member2131[2];
            this.boneIds[3] = options.member2131[3];
        } else {
            this.boneIds = new Array(4);
            this.boneIds[0] = d;
            this.boneIds[1] = d;
            this.boneIds[2] = d;
            this.boneIds[3] = d;
        }
        this.vertices = new Array(4);
        this.vertices[0] = options.vertexA;
        this.vertices[1] = options.vertexB;
        this.vertices[2] = options.vertexC;
        this.vertices[3] = options.vertexD;
        this.faces = new Array(2);
        this.faces[0] = [0, 2, 1];
        this.faces[1] = [0, 3, 2];
        if (options.member2132 === true) {
            this.faces[2] = [0, 1, 2];
            this.faces[3] = [0, 2, 3];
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

    getRGBA() {
        return this.rgba;
    }

    getVertexColours(): undefined {
        return undefined;
    }

    getModel() {
        return new ModelRaw({
            member1880: this
        });
    }
}
