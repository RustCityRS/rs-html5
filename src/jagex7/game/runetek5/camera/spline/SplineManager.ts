import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 831 obf: bootstrap.bfm.b
// 831 obf: bootstrap.bfm
export class SplineManager {
    private constructor() {}

    // 831 obf: bootstrap.bfm._mmw
    static field_3361: number = 2;

    // 831 obf: bootstrap.bfm._mmx
    static field_3362: number;

    // 831 obf: bootstrap.bfm._mmy
    static method_2792: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.bfm._mna
    static method_2793: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 831 obf: bootstrap.bfm._mnh
    static method_2794: (arg0: number) => number;

    // 831 obf: bootstrap.bfm._mnj
    static method_2795: (arg0: number) => BSplineCubic | undefined;
}
// 831 obf: bootstrap.bfm.a
const field_6051 = SplineManager.field_3361;
// 831 obf: bootstrap.bfm._mmx
SplineManager.field_3362 = 65535;
// 831 obf: bootstrap.bfm.e
const field_6052 = vec3.create();
// 831 obf: bootstrap.bfm.d
const field_6053 = new Array<{ method_2762: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_6051);
// 831 obf: bootstrap.bfm.c
const field_6054 = new Array<Float32Array[] | undefined>(field_6051);
// 831 obf: bootstrap.bfm.g
const field_6055 = new Array<number>();

// 831 obf: bootstrap.bfm._mmy
SplineManager.method_2792 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3361) {
        if (arg1 < 2) {
            throw new Error('478 ' + arg1);
        }
        field_6053[arg0] = undefined;
        field_6055[arg0] = arg1;
    }
};

// 831 obf: bootstrap.bfm._mna
Object.defineProperty(SplineManager, 'method_2793', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3361) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_6055[arg0]) {
            return;
        }
        if (field_6053[arg0] !== undefined) {
            (vec3.method_184 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6052) => number[]) & typeof vec3.method_184)(
                arg3,
                arg2,
                field_6052
            );
            (vec3.method_184 as ((arg0: number[], arg1: typeof field_6052, arg2: typeof arg3) => number[]) & typeof vec3.method_184)(
                arg2,
                field_6052,
                arg3
            );
            field_6053[arg0].method_2762(arg2, arg3, arg4);
            return;
        }
        if (field_6054[arg0] === undefined) {
            (field_6054[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_184 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6052) => number[]) & typeof vec3.method_184)(
                arg3,
                arg2,
                field_6052
            );
            (vec3.method_184 as ((arg0: number[], arg1: typeof field_6052, arg2: typeof arg3) => number[]) & typeof vec3.method_184)(
                arg2,
                field_6052,
                arg3
            );
            (field_6053[arg0] as { method_2762: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_3319: unknown[];
                    field_3320: Float32Array<ArrayBufferLike>;
                    field_3321: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3319: [field_6054[arg0][0], field_6054[arg0][1], arg3, arg2],
                field_3320: field_6054[arg0][2],
                field_3321: arg4
            });
            field_6054[arg0] = undefined;
        }
    }
});

// 831 obf: bootstrap.bfm._mnh
SplineManager.method_2794 = (arg0: number): number => {
    return field_6055[arg0];
};

// 831 obf: bootstrap.bfm._mnj
Object.defineProperty(SplineManager, 'method_2795', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_6053[arg0];
    }
});
