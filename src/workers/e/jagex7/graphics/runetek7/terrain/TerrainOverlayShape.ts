import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';

// 822 obf: e.dil.a
// 822 obf: e.dil
export class TerrainOverlayShape {
    private constructor() {}

    // 822 obf: e.dil._iaf
    static readonly PLAIN_SHAPE: unknown = PlainTerrainOverlayShape({ id: 0 });

    // 822 obf: e.dil._iag
    static readonly DIAGONAL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: false;
            field_7543: true;
            field_7544: false;
            field_7545: true;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 1,
        field_7542: false,
        field_7543: true,
        field_7544: false,
        field_7545: true
    });

    // 822 obf: e.dil._iam
    static readonly LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: undefined;
            field_7543: false;
            field_7544: false;
            field_7545: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 2,
        field_7542: undefined,
        field_7543: false,
        field_7544: false,
        field_7545: true,
        yAxisCenter: 1
    });

    // 822 obf: e.dil._iap
    static readonly RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: undefined;
            field_7543: false;
            field_7544: true;
            field_7545: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 3,
        field_7542: undefined,
        field_7543: false,
        field_7544: true,
        field_7545: false,
        yAxisCenter: 1
    });

    // 822 obf: e.dil._iaq
    static readonly LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: undefined;
            field_7543: true;
            field_7544: true;
            field_7545: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 4,
        field_7542: undefined,
        field_7543: true,
        field_7544: true,
        field_7545: false,
        yAxisCenter: 1
    });

    // 822 obf: e.dil._ias
    static readonly RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: undefined;
            field_7543: true;
            field_7544: false;
            field_7545: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 5,
        field_7542: undefined,
        field_7543: true,
        field_7544: false,
        field_7545: true,
        yAxisCenter: 1
    });

    // 822 obf: e.dil._iau
    static readonly HALF_SQUARE_SHAPE: unknown = HalfSquareTerrainOverlayShape({ id: 6 });

    // 822 obf: e.dil._iav
    static readonly CORNER_SMALL_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 7,
        field_7546: true
    });

    // 822 obf: e.dil._iaw
    static readonly CORNER_BIG_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 8,
        field_7546: false
    });

    // 822 obf: e.dil._iax
    static readonly FAN_SMALL_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 9,
        field_7542: true,
        field_7543: false,
        field_7544: false,
        field_7545: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 822 obf: e.dil._ibb
    static readonly FAN_BIG_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 10,
        field_7542: false,
        field_7543: true,
        field_7544: true,
        field_7545: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 822 obf: e.dil._hfp
    static readonly TRAPEZIUM_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7542: false;
            field_7543: true;
            field_7544: false;
            field_7545: false;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 11,
        field_7542: false,
        field_7543: true,
        field_7544: false,
        field_7545: false
    });

    // 822 obf: e.dil.getByID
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
