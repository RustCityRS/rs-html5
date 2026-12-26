import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';

// 783 obf: e.dil.a
// 783 obf: e.dil
export class TerrainOverlayShape {
    private constructor() {}

    // 783 obf: e.dil._iaf
    static readonly PLAIN_SHAPE: unknown = PlainTerrainOverlayShape({ id: 0 });

    // 783 obf: e.dil._iag
    static readonly DIAGONAL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: false;
            field_7210: true;
            field_7211: false;
            field_7212: true;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 1,
        field_7209: false,
        field_7210: true,
        field_7211: false,
        field_7212: true
    });

    // 783 obf: e.dil._iam
    static readonly LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: undefined;
            field_7210: false;
            field_7211: false;
            field_7212: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 2,
        field_7209: undefined,
        field_7210: false,
        field_7211: false,
        field_7212: true,
        yAxisCenter: 1
    });

    // 783 obf: e.dil._iap
    static readonly RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: undefined;
            field_7210: false;
            field_7211: true;
            field_7212: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 3,
        field_7209: undefined,
        field_7210: false,
        field_7211: true,
        field_7212: false,
        yAxisCenter: 1
    });

    // 783 obf: e.dil._iaq
    static readonly LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: undefined;
            field_7210: true;
            field_7211: true;
            field_7212: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 4,
        field_7209: undefined,
        field_7210: true,
        field_7211: true,
        field_7212: false,
        yAxisCenter: 1
    });

    // 783 obf: e.dil._ias
    static readonly RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: undefined;
            field_7210: true;
            field_7211: false;
            field_7212: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 5,
        field_7209: undefined,
        field_7210: true,
        field_7211: false,
        field_7212: true,
        yAxisCenter: 1
    });

    // 783 obf: e.dil._iau
    static readonly HALF_SQUARE_SHAPE: unknown = HalfSquareTerrainOverlayShape({ id: 6 });

    // 783 obf: e.dil._iav
    static readonly CORNER_SMALL_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 7,
        field_7213: true
    });

    // 783 obf: e.dil._iaw
    static readonly CORNER_BIG_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 8,
        field_7213: false
    });

    // 783 obf: e.dil._iax
    static readonly FAN_SMALL_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 9,
        field_7209: true,
        field_7210: false,
        field_7211: false,
        field_7212: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 783 obf: e.dil._ibb
    static readonly FAN_BIG_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 10,
        field_7209: false,
        field_7210: true,
        field_7211: true,
        field_7212: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 783 obf: e.dil._hfp
    static readonly TRAPEZIUM_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7209: false;
            field_7210: true;
            field_7211: false;
            field_7212: false;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 11,
        field_7209: false,
        field_7210: true,
        field_7211: false,
        field_7212: false
    });

    // 783 obf: e.dil.getByID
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
