import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 822 obf: bootstrap.xv.b
// 822 obf: bootstrap.xv
export class SplineManager {
    private constructor() {}

    // 822 obf: bootstrap.xv._mgz
    static field_3409: number = 2;

    // 822 obf: bootstrap.xv._mha
    static field_3410: number;

    // 822 obf: bootstrap.xv._mhb
    static method_3096: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.xv._mhd
    static method_3097: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 822 obf: bootstrap.xv._mhk
    static method_3098: (arg0: number) => number;

    // 822 obf: bootstrap.xv._mhl
    static method_3099: (arg0: number) => BSplineCubic | undefined;
}
// 822 obf: bootstrap.xv.a
const field_6044 = SplineManager.field_3409;
// 822 obf: bootstrap.xv._mha
SplineManager.field_3410 = 65535;
// 822 obf: bootstrap.xv.e
const field_6045 = vec3.create();
// 822 obf: bootstrap.xv.d
const field_6046 = new Array<{ method_2551: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_6044);
// 822 obf: bootstrap.xv.c
const field_6047 = new Array<Float32Array[] | undefined>(field_6044);
// 822 obf: bootstrap.xv.g
const field_6048 = new Array<number>();

// 822 obf: bootstrap.xv._mhb
SplineManager.method_3096 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3409) {
        if (arg1 < 2) {
            throw new Error('1215 ' + arg1);
        }
        field_6046[arg0] = undefined;
        field_6048[arg0] = arg1;
    }
};

// 822 obf: bootstrap.xv._mhd
Object.defineProperty(SplineManager, 'method_3097', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3409) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_6048[arg0]) {
            return;
        }
        if (field_6046[arg0] !== undefined) {
            (vec3.method_226 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6045) => number[]) & typeof vec3.method_226)(
                arg3,
                arg2,
                field_6045
            );
            (vec3.method_226 as ((arg0: number[], arg1: typeof field_6045, arg2: typeof arg3) => number[]) & typeof vec3.method_226)(
                arg2,
                field_6045,
                arg3
            );
            field_6046[arg0].method_2551(arg2, arg3, arg4);
            return;
        }
        if (field_6047[arg0] === undefined) {
            (field_6047[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_226 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6045) => number[]) & typeof vec3.method_226)(
                arg3,
                arg2,
                field_6045
            );
            (vec3.method_226 as ((arg0: number[], arg1: typeof field_6045, arg2: typeof arg3) => number[]) & typeof vec3.method_226)(
                arg2,
                field_6045,
                arg3
            );
            (field_6046[arg0] as { method_2551: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_3050: unknown[];
                    field_3051: Float32Array<ArrayBufferLike>;
                    field_3052: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3050: [field_6047[arg0][0], field_6047[arg0][1], arg3, arg2],
                field_3051: field_6047[arg0][2],
                field_3052: arg4
            });
            field_6047[arg0] = undefined;
        }
    }
});

// 822 obf: bootstrap.xv._mhk
SplineManager.method_3098 = (arg0: number): number => {
    return field_6048[arg0];
};

// 822 obf: bootstrap.xv._mhl
Object.defineProperty(SplineManager, 'method_3099', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_6046[arg0];
    }
});
