import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 780 obf: bootstrap.xi.b
// 780 obf: bootstrap.xi
export class SplineManager {
    private constructor() {}

    // 780 obf: bootstrap.xi._lww
    static field_3057: number = 2;

    // 780 obf: bootstrap.xi._lwy
    static field_3058: number;

    // 780 obf: bootstrap.xi._lwz
    static method_2600: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.xi._lxb
    static method_2601: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 780 obf: bootstrap.xi._lxi
    static method_2602: (arg0: number) => number;

    // 780 obf: bootstrap.xi._lxk
    static method_2603: (arg0: number) => BSplineCubic | undefined;
}
// 780 obf: bootstrap.xi.a
const field_5568 = SplineManager.field_3057;
// 780 obf: bootstrap.xi._lwy
SplineManager.field_3058 = 65535;
// 780 obf: bootstrap.xi.e
const field_5569 = vec3.create();
// 780 obf: bootstrap.xi.d
const field_5570 = new Array<{ method_2291: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_5568);
// 780 obf: bootstrap.xi.c
const field_5571 = new Array<Float32Array[] | undefined>(field_5568);
// 780 obf: bootstrap.xi.f
const field_5572 = new Array<number>();

// 780 obf: bootstrap.xi._lwz
SplineManager.method_2600 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3057) {
        if (arg1 < 2) {
            throw new Error('1092 ' + arg1);
        }
        field_5570[arg0] = undefined;
        field_5572[arg0] = arg1;
    }
};

// 780 obf: bootstrap.xi._lxb
Object.defineProperty(SplineManager, 'method_2601', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3057) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_5572[arg0]) {
            return;
        }
        if (field_5570[arg0] !== undefined) {
            (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5569) => number[]) & typeof vec3.method_23)(
                arg3,
                arg2,
                field_5569
            );
            (vec3.method_23 as ((arg0: number[], arg1: typeof field_5569, arg2: typeof arg3) => number[]) & typeof vec3.method_23)(
                arg2,
                field_5569,
                arg3
            );
            field_5570[arg0].method_2291(arg2, arg3, arg4);
            return;
        }
        if (field_5571[arg0] === undefined) {
            (field_5571[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5569) => number[]) & typeof vec3.method_23)(
                arg3,
                arg2,
                field_5569
            );
            (vec3.method_23 as ((arg0: number[], arg1: typeof field_5569, arg2: typeof arg3) => number[]) & typeof vec3.method_23)(
                arg2,
                field_5569,
                arg3
            );
            (field_5570[arg0] as { method_2291: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_2880: unknown[];
                    field_2881: Float32Array<ArrayBufferLike>;
                    field_2882: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2880: [field_5571[arg0][0], field_5571[arg0][1], arg3, arg2],
                field_2881: field_5571[arg0][2],
                field_2882: arg4
            });
            field_5571[arg0] = undefined;
        }
    }
});

// 780 obf: bootstrap.xi._lxi
SplineManager.method_2602 = (arg0: number): number => {
    return field_5572[arg0];
};

// 780 obf: bootstrap.xi._lxk
Object.defineProperty(SplineManager, 'method_2603', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_5570[arg0];
    }
});
