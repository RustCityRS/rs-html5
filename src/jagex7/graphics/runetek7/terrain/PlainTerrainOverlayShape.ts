// 858 f.dog (module 126)
import type { GridTile, TerrainPatch, TerrainTriangle } from './TerrainPatch';

const b = {
    tileNormal: new Float32Array(3)
};
const d = new Array<TerrainTriangle>(4);
for (let a = 0; a < d.length; a++) {
    d[a] = new Array(3);
    d[a][0] = b;
    for (let c = 1; c < d[a].length; c++) {
        d[a][c] = {
            tileNormal: new Float32Array(3)
        };
    }
}

export class PlainTerrainOverlayShape {
    readonly id: number;

    constructor(options: { id: number }) {
        this.id = options.id;
    }

    getTriangles(gridTile: GridTile, gridX: number, gridZ: number, patch: TerrainPatch) {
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
    }

    getDominantSource(m: GridTile, n: number, l: TerrainPatch) {
        return m;
    }
}
