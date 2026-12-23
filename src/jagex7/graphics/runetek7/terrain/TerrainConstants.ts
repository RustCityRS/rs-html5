// 858 f.dxt, bootstrap.btw (module 87)
import type { TerrainVertex, TerrainSource } from './TerrainPatch';

type MutableVertex = Partial<TerrainVertex> & { tileNormal: Float32Array };

export class TerrainConstants {
    static readonly CORNER_0: number = 0;
    static readonly CORNER_1: number = 1;
    static readonly CORNER_2: number = 2;
    static readonly CORNER_3: number = 3;
    static readonly CORNER_4: number = 4;
    static readonly CORNER_5: number = 5;
    static readonly CORNER_6: number = 6;
    static readonly CORNER_7: number = 7;
    static readonly EMPTY_SOURCE = {
        priority: -1,
        rgba: 0,
        textureID: -1,
        textureScale: 512,
        textureSlot: -1,
        size: -1,
        underwaterColour: 0,
        underwaterHeight: 0
    };
    static readonly member748: number = 0;
    static readonly member749: number = 1;
    static readonly member750: number = 2;

    static getCornerCoord(h: number, i: number) {
        return CORNERS[(i + h) & 3];
    }

    static getEdgeCentreOffset(corner: number, rotation: number) {
        return EDGE_CENTRE_OFFSETS[(corner + rotation) & 3];
    }

    static copyVertexSource(src: Partial<TerrainVertex>, dst: Partial<TerrainSource>) {
        dst.rgba = src.rgba;
        dst.member754 = src.member754;
        dst.textureID = src.textureID;
        dst.textureScale = src.textureScale;
        dst.underwaterColour = src.underwaterColour;
        dst.underwaterHeight = src.underwaterHeight;
    }

    static copyVertexLocationAndNormal(src: MutableVertex, dst: MutableVertex) {
        dst.x = src.x;
        dst.y = src.y;
        dst.z = src.z;
        dst.tileNormal[0] = src.tileNormal[0];
        dst.tileNormal[1] = src.tileNormal[1];
        dst.tileNormal[2] = src.tileNormal[2];
    }

    static copyVertex(src: MutableVertex, dst: MutableVertex) {
        copyVertexLocationAndNormal(src, dst);
        copyVertexSource(src, dst);
    }

    static createTriangle(h: boolean, tileUnderlay: TerrainSource | null, tileOverlay: TerrainSource | null): TerrainSource | undefined {
        let k: Partial<TerrainSource> | undefined;
        if (h) {
            k = {};
            copyTriangleSource(tileUnderlay, k);
        } else if (tileOverlay !== null) {
            k = {};
            copyTriangleSource(tileOverlay, k);
        } else {
            return undefined;
        }
        return k;
    }

    static getDominantSource(
        allowSamePriority: boolean,
        j: TerrainSource | null | undefined,
        ...candidates: (TerrainSource | null | undefined)[]
    ) {
        for (const i of candidates) {
            if (i === undefined || i === null) {
                continue;
            }
            if (j !== undefined && j !== null) {
                if (!i.blended) {
                    continue;
                }
                if (i.priority < j.priority) {
                    continue;
                }
                if (i.priority === j.priority && !allowSamePriority) {
                    continue;
                }
            }
            j = i;
        }
        return j;
    }
}
const EDGE_CENTRE_OFFSETS = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1]
];
const CORNERS = [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0]
];
const copyVertexSource = TerrainConstants.copyVertexSource;
const copyVertexLocationAndNormal = TerrainConstants.copyVertexLocationAndNormal;

function copyTriangleSource(src: TerrainSource, dst: Partial<TerrainSource>): asserts dst is TerrainSource {
    dst.rgba = src.rgba;
    dst.textureID = src.textureID;
    dst.textureScale = src.textureScale;
    dst.priority = src.priority;
    dst.blended = src.blended;
    dst.member760 = src.member760;
}
