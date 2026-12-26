import { BasicTerrainOverlayShape } from './BasicTerrainOverlayShape';
import { CornerTriTerrainOverlayShape } from './CornerTriTerrainOverlayShape';
import { HalfSquareTerrainOverlayShape } from './HalfSquareTerrainOverlayShape';
import { PlainTerrainOverlayShape } from './PlainTerrainOverlayShape';

// 831 obf: d.dil.a
// 831 obf: d.dil
export class TerrainOverlayShape {
    private constructor() {}

    // 831 obf: d.dil._iaf
    static readonly PLAIN_SHAPE: unknown = PlainTerrainOverlayShape({ id: 0 });

    // 831 obf: d.dil._iag
    static readonly DIAGONAL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: false;
            field_7590: true;
            field_7591: false;
            field_7592: true;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 1,
        field_7589: false,
        field_7590: true,
        field_7591: false,
        field_7592: true
    });

    // 831 obf: d.dil._iam
    static readonly LEFT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: undefined;
            field_7590: false;
            field_7591: false;
            field_7592: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 2,
        field_7589: undefined,
        field_7590: false,
        field_7591: false,
        field_7592: true,
        yAxisCenter: 1
    });

    // 831 obf: d.dil._iap
    static readonly RIGHT_SEMI_DIAGONAL_SMALL_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: undefined;
            field_7590: false;
            field_7591: true;
            field_7592: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 3,
        field_7589: undefined,
        field_7590: false,
        field_7591: true,
        field_7592: false,
        yAxisCenter: 1
    });

    // 831 obf: d.dil._iaq
    static readonly LEFT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: undefined;
            field_7590: true;
            field_7591: true;
            field_7592: false;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 4,
        field_7589: undefined,
        field_7590: true,
        field_7591: true,
        field_7592: false,
        yAxisCenter: 1
    });

    // 831 obf: d.dil._ias
    static readonly RIGHT_SEMI_DIAGONAL_BIG_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: undefined;
            field_7590: true;
            field_7591: false;
            field_7592: true;
            yAxisCenter: number;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 5,
        field_7589: undefined,
        field_7590: true,
        field_7591: false,
        field_7592: true,
        yAxisCenter: 1
    });

    // 831 obf: d.dil._iau
    static readonly HALF_SQUARE_SHAPE: unknown = HalfSquareTerrainOverlayShape({ id: 6 });

    // 831 obf: d.dil._iav
    static readonly CORNER_SMALL_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 7,
        field_7593: true
    });

    // 831 obf: d.dil._iaw
    static readonly CORNER_BIG_SHAPE: unknown = CornerTriTerrainOverlayShape({
        id: 8,
        field_7593: false
    });

    // 831 obf: d.dil._iax
    static readonly FAN_SMALL_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 9,
        field_7589: true,
        field_7590: false,
        field_7591: false,
        field_7592: true,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 831 obf: d.dil._ibb
    static readonly FAN_BIG_SHAPE: BasicTerrainOverlayShape = BasicTerrainOverlayShape({
        id: 10,
        field_7589: false,
        field_7590: true,
        field_7591: true,
        field_7592: false,
        xAxisCenter: -0.5,
        yAxisCenter: 0.5
    });

    // 831 obf: d.dil._hfp
    static readonly TRAPEZIUM_SHAPE: BasicTerrainOverlayShape = (
        BasicTerrainOverlayShape as ((arg0: {
            id: number;
            field_7589: false;
            field_7590: true;
            field_7591: false;
            field_7592: false;
        }) => BasicTerrainOverlayShape) &
            typeof BasicTerrainOverlayShape
    )({
        id: 11,
        field_7589: false,
        field_7590: true,
        field_7591: false,
        field_7592: false
    });

    // 831 obf: d.dil.getByID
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
