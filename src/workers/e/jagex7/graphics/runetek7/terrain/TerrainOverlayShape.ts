import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';

// 780 obf: e.dil.a
// 780 obf: e.dil
export class TerrainOverlayShape {
    private constructor() {}

    // 780 obf: e.dil._iaf
    static readonly PLAIN_SHAPE: unknown = PlainTerrainOverlayShape({ id: 0 });

    // 780 obf: e.dil._iag
    static readonly DIAGONAL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: false;
            field_7180: true;
            field_7181: false;
            field_7182: true;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 1,
        field_7179: false,
        field_7180: true,
        field_7181: false,
        field_7182: true
    });

    // 780 obf: e.dil._iam
    static readonly LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: undefined;
            field_7180: false;
            field_7181: false;
            field_7182: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 2,
        field_7179: undefined,
        field_7180: false,
        field_7181: false,
        field_7182: true,
        yAxisCenter: 1
    });

    // 780 obf: e.dil._iap
    static readonly RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: undefined;
            field_7180: false;
            field_7181: true;
            field_7182: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 3,
        field_7179: undefined,
        field_7180: false,
        field_7181: true,
        field_7182: false,
        yAxisCenter: 1
    });

    // 780 obf: e.dil._iaq
    static readonly LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: undefined;
            field_7180: true;
            field_7181: true;
            field_7182: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 4,
        field_7179: undefined,
        field_7180: true,
        field_7181: true,
        field_7182: false,
        yAxisCenter: 1
    });

    // 780 obf: e.dil._ias
    static readonly RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: undefined;
            field_7180: true;
            field_7181: false;
            field_7182: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 5,
        field_7179: undefined,
        field_7180: true,
        field_7181: false,
        field_7182: true,
        yAxisCenter: 1
    });

    // 780 obf: e.dil._iau
    static readonly HALF_SQUARE_SHAPE: unknown = HalfSquareTerrainOverlayShape({ id: 6 });

    // 780 obf: e.dil._iav
    static readonly CORNER_SMALL_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 7,
        field_7183: true
    });

    // 780 obf: e.dil._iaw
    static readonly CORNER_BIG_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 8,
        field_7183: false
    });

    // 780 obf: e.dil._iax
    static readonly FAN_SMALL_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 9,
        field_7179: true,
        field_7180: false,
        field_7181: false,
        field_7182: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 780 obf: e.dil._ibb
    static readonly FAN_BIG_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 10,
        field_7179: false,
        field_7180: true,
        field_7181: true,
        field_7182: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 780 obf: e.dil._hfp
    static readonly TRAPEZIUM_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7179: false;
            field_7180: true;
            field_7181: false;
            field_7182: false;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 11,
        field_7179: false,
        field_7180: true,
        field_7181: false,
        field_7182: false
    });

    // 780 obf: e.dil.getByID
    static getByID(arg0: number): unknown {
        for (const var1 in TerrainOverlayShape) {
            const var2 = (TerrainOverlayShape as typeof TerrainOverlayShape & Record<string, unknown>)[var1];
            if ((var2 as { id: number }).id === arg0) {
                return var2;
            }
        }
        return undefined;
    }
}
