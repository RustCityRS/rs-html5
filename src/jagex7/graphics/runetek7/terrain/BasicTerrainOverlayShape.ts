// 858 f.dop (module 125)
import { TerrainConstants } from './TerrainConstants';
const TRI_0 = 0;
const TRI_1 = 1;
const TRI_2 = 2;
const TRI_3 = 3;
const g = {
    tileNormal: new Float32Array(3)
};
const i = new Array(4);
for (let k = 0; k < i.length; k++) {
    i[k] = new Array(3);
    for (let e = 0; e < i[k].length; e++) {
        i[k][e] = {
            tileNormal: new Float32Array(3)
        };
    }
}
const l = new Array(4);
const triangles = new Array(4);
export function BasicTerrainOverlayShape(u) {
    const q = {} as {
        id: any;
        getTriangles: (gridTile?: any, gridX?: any, gridZ?: any, patch?: any) => any[];
        getDominantSource: (tile?: any, corner?: any, patch?: any) => any;
    };
    let j;
    const triangleUsages = new Array(4);
    let v = 0;
    let r = 0;
    if (u.id === undefined) {
        throw new Error('2185 ');
    }
    j = q.id = u.id;
    triangleUsages[TRI_2] = u.member1154;
    triangleUsages[TRI_0] = u.member1155;
    triangleUsages[TRI_1] = u.member1156;
    triangleUsages[TRI_3] = u.member1157;
    if (u.xAxisCenter !== undefined) {
        v = u.xAxisCenter;
    }
    if (u.yAxisCenter !== undefined) {
        r = u.yAxisCenter;
    }
    q.getTriangles = function (gridTile, gridX, gridZ, patch) {
        for (let triangle = TRI_0; triangle <= TRI_3; triangle++) {
            triangles[triangle] = TerrainConstants.createTriangle(triangleUsages[triangle], gridTile.tileUnderlay, gridTile.tileOverlay);
            if (triangles[triangle] === undefined) {
                continue;
            }
            triangles[triangle].member760 = gridTile.member766 === TerrainConstants.member750 && !triangleUsages[triangle];
        }
        let xFactor = v;
        let zFactor = r;
        if (gridTile.rotation === 1) {
            var I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_1];
            triangles[TRI_1] = triangles[TRI_2];
            triangles[TRI_2] = triangles[TRI_3];
            triangles[TRI_3] = I;
            var z = zFactor;
            zFactor = -xFactor;
            xFactor = z;
        } else if (gridTile.rotation === 2) {
            var I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_2];
            triangles[TRI_2] = I;
            I = triangles[TRI_3];
            triangles[TRI_3] = triangles[TRI_1];
            triangles[TRI_1] = I;
            zFactor = -zFactor;
            xFactor = -xFactor;
        } else if (gridTile.rotation === 3) {
            var I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_3];
            triangles[TRI_3] = triangles[TRI_2];
            triangles[TRI_2] = triangles[TRI_1];
            triangles[TRI_1] = I;
            var z = zFactor;
            zFactor = xFactor;
            xFactor = -z;
        }
        for (var C = TRI_0; C <= TRI_3; C++) {
            if (triangles[C] === undefined) {
                continue;
            }
            triangles[C].underwaterColour = gridTile.underwaterColour;
            triangles[C].underwaterHeight = gridTile.underwaterHeight;
        }
        const dominantSource = TerrainConstants.getDominantSource(
            false,
            TerrainConstants.EMPTY_SOURCE,
            gridTile.tileUnderlay,
            gridTile.tileOverlay
        );
        patch.interpolateCentreVertex(gridTile, gridX, gridZ, xFactor, zFactor, g, dominantSource);
        for (var C = TRI_0; C <= TRI_3; C++) {
            if (triangles[C] === undefined || (triangles[C].rgba & 255) === 0) {
                l[C] = undefined;
                continue;
            }
            const B = triangles[C];
            i[C].member760 = triangles[C].member760;
            const A = (l[C] = i[C]);
            const D = A[0];
            TerrainConstants.copyVertexLocationAndNormal(g, D);
            TerrainConstants.copyVertexSource(B.blended ? g : B, D);
            if (C == TRI_0) {
                patch.getSharedVertex(A[1], gridX, gridZ, gridX, gridZ, B);
                patch.getSharedVertex(A[2], gridX + 1, gridZ, gridX, gridZ, B);
            } else if (C == TRI_1) {
                patch.getSharedVertex(A[1], gridX + 1, gridZ, gridX, gridZ, B);
                patch.getSharedVertex(A[2], gridX + 1, gridZ + 1, gridX, gridZ, B);
            } else if (C == TRI_2) {
                patch.getSharedVertex(A[1], gridX + 1, gridZ + 1, gridX, gridZ, B);
                patch.getSharedVertex(A[2], gridX, gridZ + 1, gridX, gridZ, B);
            } else if (C == TRI_3) {
                patch.getSharedVertex(A[1], gridX, gridZ + 1, gridX, gridZ, B);
                patch.getSharedVertex(A[2], gridX, gridZ, gridX, gridZ, B);
            }
        }
        return l;
    };
    const t = q.getTriangles;
    const getUseOverlay = function (x, y) {
        return triangleUsages[(x + y) & 3];
    };
    const getSource = function (x, y) {
        return getUseOverlay(y, x.rotation) ? x.tileUnderlay : x.tileOverlay;
    };
    q.getDominantSource = function (tile, corner, patch) {
        let A, z;
        switch (corner) {
            case TerrainConstants.CORNER_4:
                A = getSource(tile, TRI_0);
                z = getSource(tile, TRI_3);
                break;
            case TerrainConstants.CORNER_7:
                A = getSource(tile, TRI_0);
                z = getSource(tile, TRI_1);
                break;
            case TerrainConstants.CORNER_5:
                A = getSource(tile, TRI_2);
                z = getSource(tile, TRI_3);
                break;
            case TerrainConstants.CORNER_6:
                A = getSource(tile, TRI_2);
                z = getSource(tile, TRI_1);
                break;
            default:
                throw new Error('2186 ' + corner);
        }
        return TerrainConstants.getDominantSource(false, A, z);
    };
    const p = q.getDominantSource;
    u = undefined;
    return q;
}
