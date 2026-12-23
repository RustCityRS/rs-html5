// 858 f.dtq (module 127)
import type { TerrainSource, TerrainPatch, GridTile, TerrainTriangle } from './TerrainPatch';
import { TerrainConstants } from './TerrainConstants';

const d = new Array<TerrainTriangle>(4);
for (let a = 0; a < d.length; a++) {
    d[a] = new Array(3);
    for (let c = 0; c < d[a].length; c++) {
        d[a][c] = {
            tileNormal: new Float32Array(3)
        };
    }
}
const b = {
    tileNormal: new Float32Array(3)
};
const g = {
    tileNormal: new Float32Array(3)
};
const e = new Array<TerrainTriangle | undefined>(4);

export class CornerTriTerrainOverlayShape {
    private readonly n: boolean;

    readonly id: number;

    constructor(options: { id: number; member1160: boolean }) {
        this.id = options.id;
        this.n = options.member1160;
    }

    getTriangles(q: GridTile, t: number, s: number, p: TerrainPatch) {
        const r = this.n ? q.tileUnderlay : q.tileOverlay;
        const u = this.n ? q.tileOverlay : q.tileUnderlay;
        if (r !== null) {
            r.underwaterColour = q.underwaterColour;
            r.underwaterHeight = q.underwaterHeight;
        }
        if (u !== null) {
            u.underwaterColour = q.underwaterColour;
            u.underwaterHeight = q.underwaterHeight;
        }
        const dominantSource = TerrainConstants.getDominantSource(false, TerrainConstants.EMPTY_SOURCE, q.tileUnderlay, q.tileOverlay);
        this.build(q, t, s, dominantSource, r, u, p);
        return e;
    }

    getDominantSource(q: GridTile, s: number, p: TerrainPatch) {
        const r = this.n ? q.tileUnderlay : q.tileOverlay;
        const t = this.n ? q.tileOverlay : q.tileUnderlay;
        if (s === TerrainConstants.CORNER_4) {
            return q.rotation === 0 ? r : t;
        } else if (s === TerrainConstants.CORNER_7) {
            return q.rotation === 3 ? r : t;
        } else if (s === TerrainConstants.CORNER_5) {
            return q.rotation === 1 ? r : t;
        } else if (s === TerrainConstants.CORNER_6) {
            return q.rotation === 2 ? r : t;
        } else {
            throw new Error('1732 ' + s);
        }
    }

    private build(B: GridTile, p: number, D: number, z: TerrainSource, s: TerrainSource | null, A: TerrainSource | null, x: TerrainPatch) {
        let q: TerrainTriangle;

        const edgeCentreOffset = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_0, B.rotation);
        const E = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_3, B.rotation);
        x.interpolateCentreVertex(B, p, D, edgeCentreOffset[0], edgeCentreOffset[1], b, z);
        x.interpolateCentreVertex(B, p, D, E[0], E[1], g, z);
        if (s !== null && (s.rgba & 255) !== 0) {
            const cornerCoord = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_4, B.rotation);
            d[0].member760 = B.member766 === TerrainConstants.member750 && !this.n;
            q = e[0] = d[0];
            TerrainConstants.copyVertexLocationAndNormal(b, q[0]);
            TerrainConstants.copyVertexSource(s.blended ? b : s, q[0]);
            x.getSharedVertex(q[1], p + cornerCoord[0], D + cornerCoord[1], p, D, s);
            TerrainConstants.copyVertexLocationAndNormal(g, q[2]);
            TerrainConstants.copyVertexSource(s.blended ? g : s, q[2]);
        } else {
            e[0] = undefined;
        }
        if (A !== null && (A.rgba & 255) !== 0) {
            const v = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_5, B.rotation);
            const r = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_6, B.rotation);
            const u = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_7, B.rotation);
            const y = B.member766 === TerrainConstants.member750 && this.n;
            d[1].member760 = d[2].member760 = d[3].member760 = y;
            q = e[1] = d[1];
            TerrainConstants.copyVertexLocationAndNormal(b, q[0]);
            TerrainConstants.copyVertexSource(A.blended ? b : A, q[0]);
            x.getSharedVertex(q[1], p + r[0], D + r[1], p, D, A);
            x.getSharedVertex(q[2], p + v[0], D + v[1], p, D, A);
            q = e[2] = d[2];
            TerrainConstants.copyVertexLocationAndNormal(b, q[0]);
            TerrainConstants.copyVertexSource(A.blended ? b : A, q[0]);
            TerrainConstants.copyVertexLocationAndNormal(g, q[1]);
            TerrainConstants.copyVertexSource(A.blended ? g : A, q[1]);
            x.getSharedVertex(q[2], p + r[0], D + r[1], p, D, A);
            q = e[3] = d[3];
            TerrainConstants.copyVertexLocationAndNormal(g, q[0]);
            TerrainConstants.copyVertexSource(A.blended ? g : A, q[0]);
            x.getSharedVertex(q[1], p + u[0], D + u[1], p, D, A);
            x.getSharedVertex(q[2], p + r[0], D + r[1], p, D, A);
        } else {
            e[1] = e[2] = e[3] = undefined;
        }
    }
}
