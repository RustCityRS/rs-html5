import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 855 obf: bootstrap.baz.b
// 855 obf: bootstrap.baz
export class SplineManager {
    private constructor() {}

    // 855 obf: bootstrap.baz._mmc
    static field_2483: number = 2;

    // 855 obf: bootstrap.baz._mmd
    static field_2484: number;

    // 855 obf: bootstrap.baz._mme
    static method_2369: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.baz._mmf
    static method_2370: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 855 obf: bootstrap.baz._mmm
    static method_2371: (arg0: number) => number;

    // 855 obf: bootstrap.baz._mmn
    static method_2372: (arg0: number) => BSplineCubic | undefined;
}
// 855 obf: bootstrap.baz.a
const field_5754 = SplineManager.field_2483;
// 855 obf: bootstrap.baz._mmd
SplineManager.field_2484 = 65535;
// 855 obf: bootstrap.baz.e
const field_5755 = vec3.create();
// 855 obf: bootstrap.baz.d
const field_5756 = new Array<{ method_2033: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_5754);
// 855 obf: bootstrap.baz.c
const field_5757 = new Array<Float32Array[] | undefined>(field_5754);
// 855 obf: bootstrap.baz.g
const field_5758 = new Array<number>();

// 855 obf: bootstrap.baz._mme
SplineManager.method_2369 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_2483) {
        if (arg1 < 2) {
            throw new Error('1270 ' + arg1);
        }
        field_5756[arg0] = undefined;
        field_5758[arg0] = arg1;
    }
};

// 855 obf: bootstrap.baz._mmf
Object.defineProperty(SplineManager, 'method_2370', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_2483) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_5758[arg0]) {
            return;
        }
        if (field_5756[arg0] !== undefined) {
            (vec3.method_325 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5755) => number[]) & typeof vec3.method_325)(
                arg3,
                arg2,
                field_5755
            );
            (vec3.method_325 as ((arg0: number[], arg1: typeof field_5755, arg2: typeof arg3) => number[]) & typeof vec3.method_325)(
                arg2,
                field_5755,
                arg3
            );
            field_5756[arg0].method_2033(arg2, arg3, arg4);
            return;
        }
        if (field_5757[arg0] === undefined) {
            (field_5757[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_325 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5755) => number[]) & typeof vec3.method_325)(
                arg3,
                arg2,
                field_5755
            );
            (vec3.method_325 as ((arg0: number[], arg1: typeof field_5755, arg2: typeof arg3) => number[]) & typeof vec3.method_325)(
                arg2,
                field_5755,
                arg3
            );
            (field_5756[arg0] as { method_2033: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_2322: unknown[];
                    field_2330: Float32Array<ArrayBufferLike>;
                    field_2331: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2322: [field_5757[arg0][0], field_5757[arg0][1], arg3, arg2],
                field_2330: field_5757[arg0][2],
                field_2331: arg4
            });
            field_5757[arg0] = undefined;
        }
    }
});

// 855 obf: bootstrap.baz._mmm
SplineManager.method_2371 = (arg0: number): number => {
    return field_5758[arg0];
};

// 855 obf: bootstrap.baz._mmn
Object.defineProperty(SplineManager, 'method_2372', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_5756[arg0];
    }
});
