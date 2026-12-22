// 858 f.dil (module 128)
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';
import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
const TerrainOverlayShapeEntries = {
    PLAIN_SHAPE: PlainTerrainOverlayShape({
        id: 0
    }),
    DIAGONAL_SHAPE: BasicTerrainOverlayShape({
        id: 1,
        member1154: false,
        member1155: true,
        member1156: false,
        member1157: true
    }),
    LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape({
        id: 2,
        member1154: undefined,
        member1155: false,
        member1156: false,
        member1157: true,
        yAxisCenter: 1
    }),
    RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape({
        id: 3,
        member1154: undefined,
        member1155: false,
        member1156: true,
        member1157: false,
        yAxisCenter: 1
    }),
    LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape({
        id: 4,
        member1154: undefined,
        member1155: true,
        member1156: true,
        member1157: false,
        yAxisCenter: 1
    }),
    RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape({
        id: 5,
        member1154: undefined,
        member1155: true,
        member1156: false,
        member1157: true,
        yAxisCenter: 1
    }),
    HALF_SQUARE_SHAPE: HalfSquareTerrainOverlayShape({
        id: 6
    }),
    CORNER_SMALL_SHAPE: CornerTriTerrainOverlayShape({
        id: 7,
        member1160: true
    }),
    CORNER_BIG_SHAPE: CornerTriTerrainOverlayShape({
        id: 8,
        member1160: false
    }),
    FAN_SMALL_SHAPE: BasicTerrainOverlayShape({
        id: 9,
        member1154: true,
        member1155: false,
        member1156: false,
        member1157: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    }),
    FAN_BIG_SHAPE: BasicTerrainOverlayShape({
        id: 10,
        member1154: false,
        member1155: true,
        member1156: true,
        member1157: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    }),
    TRAPEZIUM_SHAPE: BasicTerrainOverlayShape({
        id: 11,
        member1154: false,
        member1155: true,
        member1156: false,
        member1157: false
    })
};
export const TerrainOverlayShape = TerrainOverlayShapeEntries as typeof TerrainOverlayShapeEntries & { getByID: (shapeId?: any) => any };
TerrainOverlayShape.getByID = function (shapeId) {
    for (let shapeName in TerrainOverlayShape) {
        const shape = TerrainOverlayShape[shapeName];
        if (shape.id === shapeId) {
            return shape;
        }
    }
    return undefined;
};
