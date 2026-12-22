// 858 f.ecz (module 88)
import { TerrainConstants } from './TerrainConstants';
const c = new Array(4);
for (let a = 0; a < c.length; a++) {
    c[a] = new Array(3);
    for (let b = 0; b < c[a].length; b++) {
        c[a][b] = {
            tileNormal: new Float32Array(3)
        };
    }
    c[a].member760 = false;
}
const e = {
    tileNormal: new Float32Array(3)
};
const g = {
    tileNormal: new Float32Array(3)
};
const d = new Array(4);
export function HalfSquareTerrainOverlayShape(i) {
    const l = {} as {
        id: any;
        getTriangles: (q?: any, t?: any, r?: any, p?: any) => any[];
        getDominantSource: (p?: any, q?: any, o?: any) => any;
    };
    let n;
    if (i.id === undefined) {
        throw new Error('2187 ');
    }
    n = l.id = i.id;
    const m = function (y, o, B, x, p, A, v) {
        const edgeCentreOffset = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_1, y.rotation);
        const s = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_3, y.rotation);
        v.interpolateCentreVertex(y, o, B, edgeCentreOffset[0], edgeCentreOffset[1], e, x);
        v.interpolateCentreVertex(y, o, B, s[0], s[1], g, x);
        if (p !== null && (p.rgba & 255) !== 0) {
            const cornerCoord = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_5, y.rotation);
            const z = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_4, y.rotation);
            var q = (d[0] = c[0]);
            TerrainConstants.copyVertexLocationAndNormal(e, q[0]);
            TerrainConstants.copyVertexSource(p.blended ? e : p, q[0]);
            v.getSharedVertex(q[1], o + cornerCoord[0], B + cornerCoord[1], o, B, p);
            v.getSharedVertex(q[2], o + z[0], B + z[1], o, B, p);
            var q = (d[1] = c[1]);
            TerrainConstants.copyVertexLocationAndNormal(e, q[0]);
            TerrainConstants.copyVertexSource(p.blended ? e : p, q[0]);
            v.getSharedVertex(q[1], o + z[0], B + z[1], o, B, p);
            TerrainConstants.copyVertexLocationAndNormal(g, q[2]);
            TerrainConstants.copyVertexSource(p.blended ? g : p, q[2]);
        } else {
            d[0] = d[1] = undefined;
        }
        if (A !== null && (A.rgba & 255) !== 0) {
            const r = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_6, y.rotation);
            const t = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_7, y.rotation);
            c[2].member760 = c[3].member760 = y.member766 === TerrainConstants.member750;
            var q = (d[2] = c[2]);
            TerrainConstants.copyVertexLocationAndNormal(e, q[0]);
            TerrainConstants.copyVertexSource(A.blended ? e : A, q[0]);
            TerrainConstants.copyVertexLocationAndNormal(g, q[1]);
            TerrainConstants.copyVertexSource(A.blended ? g : A, q[1]);
            v.getSharedVertex(q[2], o + t[0], B + t[1], o, B, A);
            var q = (d[3] = c[3]);
            TerrainConstants.copyVertexLocationAndNormal(e, q[0]);
            TerrainConstants.copyVertexSource(A.blended ? e : A, q[0]);
            v.getSharedVertex(q[1], o + t[0], B + t[1], o, B, A);
            v.getSharedVertex(q[2], o + r[0], B + r[1], o, B, A);
        } else {
            d[2] = d[3] = undefined;
        }
    };
    l.getTriangles = function (q, t, r, p) {
        const s = q.tileUnderlay;
        const o = q.tileOverlay;
        if (s !== null) {
            s.underwaterColour = q.underwaterColour;
            s.underwaterHeight = q.underwaterHeight;
        }
        if (o !== null) {
            o.underwaterColour = q.underwaterColour;
            o.underwaterHeight = q.underwaterHeight;
        }
        const dominantSource = TerrainConstants.getDominantSource(false, TerrainConstants.EMPTY_SOURCE, s, o);
        m(q, t, r, dominantSource, s, o, p);
        return d;
    };
    l.getDominantSource = function (p, q, o) {
        switch (q) {
            case TerrainConstants.CORNER_4:
                return p.rotation === 0 || p.rotation === 3 ? p.tileUnderlay : p.tileOverlay;
            case TerrainConstants.CORNER_7:
                return p.rotation === 2 || p.rotation === 3 ? p.tileUnderlay : p.tileOverlay;
            case TerrainConstants.CORNER_5:
                return p.rotation === 0 || p.rotation === 1 ? p.tileUnderlay : p.tileOverlay;
            case TerrainConstants.CORNER_6:
                return p.rotation === 1 || p.rotation === 2 ? p.tileUnderlay : p.tileOverlay;
            default:
                throw new Error('2188 ' + q);
        }
    };
    const j = l.getDominantSource;
    i = undefined;
    return l;
}
