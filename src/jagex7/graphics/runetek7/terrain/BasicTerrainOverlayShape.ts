// 858 f.dop (module 125)

import type { GridTile, TerrainPatch, TerrainTriangle, TerrainSource } from './TerrainPatch';
import { TerrainConstants } from './TerrainConstants';

const TRI_0 = 0;
const TRI_1 = 1;
const TRI_2 = 2;
const TRI_3 = 3;
const g = {
    tileNormal: new Float32Array(3)
};
const i = new Array<TerrainTriangle>(4);
for (let k = 0; k < i.length; k++) {
    i[k] = new Array(3);
    for (let e = 0; e < i[k].length; e++) {
        i[k][e] = {
            tileNormal: new Float32Array(3)
        };
    }
}
const l = new Array<TerrainTriangle | undefined>(4);
const triangles = new Array<TerrainSource | undefined>(4);

export class BasicTerrainOverlayShape {
    private readonly triangleUsages = new Array<boolean>(4);
    private readonly v: number = 0;
    private readonly r: number = 0;

    readonly id: number;

    constructor(options: {
        id: number;
        member1154: boolean;
        member1155: boolean;
        member1156: boolean;
        member1157: boolean;
        xAxisCenter?: number;
        yAxisCenter?: number;
    }) {
        this.id = options.id;
        this.triangleUsages[TRI_2] = options.member1154;
        this.triangleUsages[TRI_0] = options.member1155;
        this.triangleUsages[TRI_1] = options.member1156;
        this.triangleUsages[TRI_3] = options.member1157;
        if (options.xAxisCenter !== undefined) {
            this.v = options.xAxisCenter;
        }
        if (options.yAxisCenter !== undefined) {
            this.r = options.yAxisCenter;
        }
    }

    getTriangles(gridTile: GridTile, gridX: number, gridZ: number, patch: TerrainPatch) {
        let I: TerrainSource | undefined;
        let z: number;

        for (let triangle = TRI_0; triangle <= TRI_3; triangle++) {
            triangles[triangle] = TerrainConstants.createTriangle(
                this.triangleUsages[triangle],
                gridTile.tileUnderlay,
                gridTile.tileOverlay
            );
            if (triangles[triangle] === undefined) {
                continue;
            }
            triangles[triangle].member760 = gridTile.member766 === TerrainConstants.member750 && !this.triangleUsages[triangle];
        }
        let xFactor = this.v;
        let zFactor = this.r;
        if (gridTile.rotation === 1) {
            I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_1];
            triangles[TRI_1] = triangles[TRI_2];
            triangles[TRI_2] = triangles[TRI_3];
            triangles[TRI_3] = I;
            z = zFactor;
            zFactor = -xFactor;
            xFactor = z;
        } else if (gridTile.rotation === 2) {
            I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_2];
            triangles[TRI_2] = I;
            I = triangles[TRI_3];
            triangles[TRI_3] = triangles[TRI_1];
            triangles[TRI_1] = I;
            zFactor = -zFactor;
            xFactor = -xFactor;
        } else if (gridTile.rotation === 3) {
            I = triangles[TRI_0];
            triangles[TRI_0] = triangles[TRI_3];
            triangles[TRI_3] = triangles[TRI_2];
            triangles[TRI_2] = triangles[TRI_1];
            triangles[TRI_1] = I;
            z = zFactor;
            zFactor = xFactor;
            xFactor = -z;
        }
        for (let C = TRI_0; C <= TRI_3; C++) {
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
        for (let C = TRI_0; C <= TRI_3; C++) {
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
    }

    getDominantSource(tile: GridTile, corner: number, patch: TerrainPatch) {
        let A: TerrainSource | undefined | null, z: TerrainSource | undefined | null;
        if (corner === TerrainConstants.CORNER_4) {
            A = this.getSource(tile, TRI_0);
            z = this.getSource(tile, TRI_3);
        } else if (corner === TerrainConstants.CORNER_7) {
            A = this.getSource(tile, TRI_0);
            z = this.getSource(tile, TRI_1);
        } else if (corner === TerrainConstants.CORNER_5) {
            A = this.getSource(tile, TRI_2);
            z = this.getSource(tile, TRI_3);
        } else if (corner === TerrainConstants.CORNER_6) {
            A = this.getSource(tile, TRI_2);
            z = this.getSource(tile, TRI_1);
        } else {
            throw new Error('2186 ' + corner);
        }
        return TerrainConstants.getDominantSource(false, A, z);
    }

    private getUseOverlay(x: number, y: number) {
        return this.triangleUsages[(x + y) & 3];
    }

    private getSource(x: GridTile, y: number) {
        return this.getUseOverlay(y, x.rotation) ? x.tileUnderlay : x.tileOverlay;
    }
}
