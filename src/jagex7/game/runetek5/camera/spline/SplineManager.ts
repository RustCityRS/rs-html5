import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 789 obf: bootstrap.tc.b
// 789 obf: bootstrap.tc
export class SplineManager {
    private constructor() {}

    // 789 obf: bootstrap.tc._mbc
    static field_3351: number = 2;

    // 789 obf: bootstrap.tc._mbe
    static field_3352: number;

    // 789 obf: bootstrap.tc._mbg
    static method_3033: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.tc._mbh
    static method_3034: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 789 obf: bootstrap.tc._mbn
    static method_3035: (arg0: number) => number;

    // 789 obf: bootstrap.tc._mbo
    static method_3036: (arg0: number) => BSplineCubic | undefined;
}
// 789 obf: bootstrap.tc.a
const field_5926 = SplineManager.field_3351;
// 789 obf: bootstrap.tc._mbe
SplineManager.field_3352 = 65535;
// 789 obf: bootstrap.tc.e
const field_5927 = vec3.create();
// 789 obf: bootstrap.tc.d
const field_5928 = new Array<{ method_2934: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_5926);
// 789 obf: bootstrap.tc.c
const field_5929 = new Array<Float32Array[] | undefined>(field_5926);
// 789 obf: bootstrap.tc.f
const field_5930 = new Array<number>();

// 789 obf: bootstrap.tc._mbg
SplineManager.method_3033 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3351) {
        if (arg1 < 2) {
            throw new Error('907 ' + arg1);
        }
        field_5928[arg0] = undefined;
        field_5930[arg0] = arg1;
    }
};

// 789 obf: bootstrap.tc._mbh
Object.defineProperty(SplineManager, 'method_3034', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3351) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_5930[arg0]) {
            return;
        }
        if (field_5928[arg0] !== undefined) {
            (vec3.method_370 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5927) => number[]) & typeof vec3.method_370)(
                arg3,
                arg2,
                field_5927
            );
            (vec3.method_370 as ((arg0: number[], arg1: typeof field_5927, arg2: typeof arg3) => number[]) & typeof vec3.method_370)(
                arg2,
                field_5927,
                arg3
            );
            field_5928[arg0].method_2934(arg2, arg3, arg4);
            return;
        }
        if (field_5929[arg0] === undefined) {
            (field_5929[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_370 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5927) => number[]) & typeof vec3.method_370)(
                arg3,
                arg2,
                field_5927
            );
            (vec3.method_370 as ((arg0: number[], arg1: typeof field_5927, arg2: typeof arg3) => number[]) & typeof vec3.method_370)(
                arg2,
                field_5927,
                arg3
            );
            (field_5928[arg0] as { method_2934: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_3290: unknown[];
                    field_3291: Float32Array<ArrayBufferLike>;
                    field_3292: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3290: [field_5929[arg0][0], field_5929[arg0][1], arg3, arg2],
                field_3291: field_5929[arg0][2],
                field_3292: arg4
            });
            field_5929[arg0] = undefined;
        }
    }
});

// 789 obf: bootstrap.tc._mbn
SplineManager.method_3035 = (arg0: number): number => {
    return field_5930[arg0];
};

// 789 obf: bootstrap.tc._mbo
Object.defineProperty(SplineManager, 'method_3036', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_5928[arg0];
    }
});
