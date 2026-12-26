import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 854 obf: bootstrap.bsa.a
// 854 obf: bootstrap.bsa
export class SplineManager {
    private constructor() {}

    // 854 obf: bootstrap.bsa._mlp
    static field_3695: number = 2;

    // 854 obf: bootstrap.bsa._mlr
    static field_2929: number;

    // 854 obf: bootstrap.bsa._mlt
    static method_2384: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.bsa._mlu
    static method_2385: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 854 obf: bootstrap.bsa._mmb
    static method_2386: (arg0: number) => number;

    // 854 obf: bootstrap.bsa._mmc
    static method_2387: (arg0: number) => BSplineCubic | undefined;
}
// 854 obf: bootstrap.bsa.e
const field_6304 = SplineManager.field_3695;
// 854 obf: bootstrap.bsa._mlr
SplineManager.field_2929 = 65535;
// 854 obf: bootstrap.bsa.d
const field_6305 = vec3.create();
// 854 obf: bootstrap.bsa.c
const field_6306 = new Array<{ method_2271: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_6304);
// 854 obf: bootstrap.bsa.b
const field_6307 = new Array<Float32Array[] | undefined>(field_6304);
// 854 obf: bootstrap.bsa.g
const field_6308 = new Array<number>();

// 854 obf: bootstrap.bsa._mlt
SplineManager.method_2384 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3695) {
        if (arg1 < 2) {
            throw new Error('1479 ' + arg1);
        }
        field_6306[arg0] = undefined;
        field_6308[arg0] = arg1;
    }
};

// 854 obf: bootstrap.bsa._mlu
Object.defineProperty(SplineManager, 'method_2385', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3695) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_6308[arg0]) {
            return;
        }
        if (field_6306[arg0] !== undefined) {
            (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6305) => number[]) & typeof vec3.method_23)(
                arg3,
                arg2,
                field_6305
            );
            (vec3.method_23 as ((arg0: number[], arg1: typeof field_6305, arg2: typeof arg3) => number[]) & typeof vec3.method_23)(
                arg2,
                field_6305,
                arg3
            );
            field_6306[arg0].method_2271(arg2, arg3, arg4);
            return;
        }
        if (field_6307[arg0] === undefined) {
            (field_6307[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6305) => number[]) & typeof vec3.method_23)(
                arg3,
                arg2,
                field_6305
            );
            (vec3.method_23 as ((arg0: number[], arg1: typeof field_6305, arg2: typeof arg3) => number[]) & typeof vec3.method_23)(
                arg2,
                field_6305,
                arg3
            );
            (field_6306[arg0] as { method_2271: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_2712: unknown[];
                    field_2713: Float32Array<ArrayBufferLike>;
                    field_2714: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2712: [field_6307[arg0][0], field_6307[arg0][1], arg3, arg2],
                field_2713: field_6307[arg0][2],
                field_2714: arg4
            });
            field_6307[arg0] = undefined;
        }
    }
});

// 854 obf: bootstrap.bsa._mmb
SplineManager.method_2386 = (arg0: number): number => {
    return field_6308[arg0];
};

// 854 obf: bootstrap.bsa._mmc
Object.defineProperty(SplineManager, 'method_2387', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_6306[arg0];
    }
});
