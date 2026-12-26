import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';

// 858 obf: f.dil.a
// 858 obf: f.dil
export class TerrainOverlayShape {
    private constructor() {}

    // 858 obf: f.dil._iaf
    static readonly PLAIN_SHAPE: unknown = PlainTerrainOverlayShape({ id: 0 });

    // 858 obf: f.dil._iag
    static readonly DIAGONAL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: false;
            field_5797: true;
            field_5798: false;
            field_5799: true;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 1,
        field_5796: false,
        field_5797: true,
        field_5798: false,
        field_5799: true
    });

    // 858 obf: f.dil._iam
    static readonly LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: undefined;
            field_5797: false;
            field_5798: false;
            field_5799: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 2,
        field_5796: undefined,
        field_5797: false,
        field_5798: false,
        field_5799: true,
        yAxisCenter: 1
    });

    // 858 obf: f.dil._iap
    static readonly RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: undefined;
            field_5797: false;
            field_5798: true;
            field_5799: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 3,
        field_5796: undefined,
        field_5797: false,
        field_5798: true,
        field_5799: false,
        yAxisCenter: 1
    });

    // 858 obf: f.dil._iaq
    static readonly LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: undefined;
            field_5797: true;
            field_5798: true;
            field_5799: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 4,
        field_5796: undefined,
        field_5797: true,
        field_5798: true,
        field_5799: false,
        yAxisCenter: 1
    });

    // 858 obf: f.dil._ias
    static readonly RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: undefined;
            field_5797: true;
            field_5798: false;
            field_5799: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 5,
        field_5796: undefined,
        field_5797: true,
        field_5798: false,
        field_5799: true,
        yAxisCenter: 1
    });

    // 858 obf: f.dil._iau
    static readonly HALF_SQUARE_SHAPE: unknown = HalfSquareTerrainOverlayShape({ id: 6 });

    // 858 obf: f.dil._iav
    static readonly CORNER_SMALL_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 7,
        field_5800: true
    });

    // 858 obf: f.dil._iaw
    static readonly CORNER_BIG_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 8,
        field_5800: false
    });

    // 858 obf: f.dil._iax
    static readonly FAN_SMALL_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 9,
        field_5796: true,
        field_5797: false,
        field_5798: false,
        field_5799: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 858 obf: f.dil._ibb
    static readonly FAN_BIG_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 10,
        field_5796: false,
        field_5797: true,
        field_5798: true,
        field_5799: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 858 obf: f.dil._hfp
    static readonly TRAPEZIUM_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_5796: false;
            field_5797: true;
            field_5798: false;
            field_5799: false;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 11,
        field_5796: false,
        field_5797: true,
        field_5798: false,
        field_5799: false
    });

    // 858 obf: f.dil.getByID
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
