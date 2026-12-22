// 858 f.dog (module 126)
const b = {
    tileNormal: new Float32Array(3)
};
const d = new Array(4);
for (let a = 0; a < d.length; a++) {
    d[a] = new Array(3);
    d[a][0] = b;
    for (let c = 1; c < d[a].length; c++) {
        d[a][c] = {
            tileNormal: new Float32Array(3)
        };
    }
}
export function PlainTerrainOverlayShape(g) {
    const j = {} as {
        id: any;
        getTriangles: (gridTile?: any, gridX?: any, gridZ?: any, patch?: any) => any[];
        getDominantSource: (m?: any, n?: any, l?: any) => any;
    };
    let k;
    if (g.id === undefined) {
        throw new Error('1899 ');
    }
    k = j.id = g.id;
    j.getTriangles = function (gridTile, gridX, gridZ, patch) {
        patch.interpolateCentreVertex(gridTile, gridX, gridZ, 0, 0, b, gridTile);
        if ((gridTile.rgba & 255) === 0) {
            return undefined;
        }
        patch.getSharedVertex(d[0][1], gridX, gridZ, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[0][2], gridX + 1, gridZ, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[1][1], gridX + 1, gridZ, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[1][2], gridX + 1, gridZ + 1, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[2][1], gridX + 1, gridZ + 1, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[2][2], gridX, gridZ + 1, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[3][1], gridX, gridZ + 1, gridX, gridZ, gridTile);
        patch.getSharedVertex(d[3][2], gridX, gridZ, gridX, gridZ, gridTile);
        return d;
    };
    j.getDominantSource = function (m, n, l) {
        return m;
    };
    const h = j.getDominantSource;
    g = undefined;
    return j;
}
