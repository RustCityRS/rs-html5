// 858 f.dxt, bootstrap.btw (module 87)
export class TerrainConstants {
    declare static CORNER_0: number;
    declare static CORNER_1: number;
    declare static CORNER_2: number;
    declare static CORNER_3: number;
    declare static CORNER_4: number;
    declare static CORNER_5: number;
    declare static CORNER_6: number;
    declare static CORNER_7: number;
    declare static EMPTY_SOURCE: any;
    declare static member748: number;
    declare static member749: number;
    declare static member750: number;
    static getCornerCoord(h, i) {
        return CORNERS[(i + h) & 3];
    }
    static getEdgeCentreOffset(corner, rotation) {
        return EDGE_CENTRE_OFFSETS[(corner + rotation) & 3];
    }
    static copyVertexSource(src, dst) {
        dst.rgba = src.rgba;
        dst.member754 = src.member754;
        dst.textureID = src.textureID;
        dst.textureScale = src.textureScale;
        dst.underwaterColour = src.underwaterColour;
        dst.underwaterHeight = src.underwaterHeight;
    }
    static copyVertexLocationAndNormal(src, dst) {
        dst.x = src.x;
        dst.y = src.y;
        dst.z = src.z;
        dst.tileNormal[0] = src.tileNormal[0];
        dst.tileNormal[1] = src.tileNormal[1];
        dst.tileNormal[2] = src.tileNormal[2];
    }
    static copyVertex(src, dst) {
        copyVertexLocationAndNormal(src, dst);
        copyVertexSource(src, dst);
    }
    static createTriangle(h, tileUnderlay, tileOverlay) {
        let k;
        if (h) {
            k = {};
            copyTriangleSource(tileUnderlay, k);
        } else if (tileOverlay !== null) {
            k = {};
            copyTriangleSource(tileOverlay, k);
        }
        return k;
    }
    static getDominantSource(allowSamePriority, _arg1?: unknown, _arg2?: unknown, _arg3?: unknown) {
        let j = arguments[1];
        let i;
        for (let h = 2; h < arguments.length; h++) {
            i = arguments[h];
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
TerrainConstants.CORNER_0 = 0;
TerrainConstants.CORNER_1 = 1;
TerrainConstants.CORNER_2 = 2;
TerrainConstants.CORNER_3 = 3;
TerrainConstants.CORNER_4 = 4;
TerrainConstants.CORNER_5 = 5;
TerrainConstants.CORNER_6 = 6;
TerrainConstants.CORNER_7 = 7;
TerrainConstants.EMPTY_SOURCE = {
    priority: -1,
    rgba: 0,
    textureID: -1,
    textureScale: 512,
    textureSlot: -1,
    size: -1,
    underwaterColour: 0,
    underwaterHeight: 0
};
var EDGE_CENTRE_OFFSETS = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1]
];
var CORNERS = [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0]
];
TerrainConstants.member748 = 0;
TerrainConstants.member749 = 1;
TerrainConstants.member750 = 2;
var copyVertexSource = TerrainConstants.copyVertexSource;
var copyVertexLocationAndNormal = TerrainConstants.copyVertexLocationAndNormal;
var copyTriangleSource = function (src, dst) {
    dst.rgba = src.rgba;
    dst.textureID = src.textureID;
    dst.textureScale = src.textureScale;
    dst.priority = src.priority;
    dst.blended = src.blended;
    dst.member760 = src.member760;
};
