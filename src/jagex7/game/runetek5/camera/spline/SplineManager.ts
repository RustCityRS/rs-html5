import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 783 obf: bootstrap.qk.b
// 783 obf: bootstrap.qk
export class SplineManager {
    private constructor() {}

    // 783 obf: bootstrap.qk._lwg
    static field_3710: number = 2;

    // 783 obf: bootstrap.qk._lwh
    static field_1692: number;

    // 783 obf: bootstrap.qk._lwi
    static method_1708: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.qk._lwk
    static method_1709: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => undefined;

    // 783 obf: bootstrap.qk._lwq
    static method_1710: (arg0: number) => number;

    // 783 obf: bootstrap.qk._lwr
    static method_1711: (arg0: number) => BSplineCubic | undefined;
}
// 783 obf: bootstrap.qk.a
const field_6062 = SplineManager.field_3710;
// 783 obf: bootstrap.qk._lwh
SplineManager.field_1692 = 65535;
// 783 obf: bootstrap.qk.e
const field_6063 = vec3.create();
// 783 obf: bootstrap.qk.d
const field_6064 = new Array<{ method_3407: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_6062);
// 783 obf: bootstrap.qk.c
const field_6065 = new Array<Float32Array[] | undefined>(field_6062);
// 783 obf: bootstrap.qk.f
const field_6066 = new Array<number>();

// 783 obf: bootstrap.qk._lwi
SplineManager.method_1708 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_3710) {
        if (arg1 < 2) {
            throw new Error('1369 ' + arg1);
        }
        field_6064[arg0] = undefined;
        field_6066[arg0] = arg1;
    }
};

// 783 obf: bootstrap.qk._lwk
Object.defineProperty(SplineManager, 'method_1709', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number, arg2: number[], arg3: number[], arg4: unknown) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_3710) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_6066[arg0]) {
            return;
        }
        if (field_6064[arg0] !== undefined) {
            (vec3.method_597 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6063) => number[]) & typeof vec3.method_597)(
                arg3,
                arg2,
                field_6063
            );
            (vec3.method_597 as ((arg0: number[], arg1: typeof field_6063, arg2: typeof arg3) => number[]) & typeof vec3.method_597)(
                arg2,
                field_6063,
                arg3
            );
            field_6064[arg0].method_3407(arg2, arg3, arg4);
            return;
        }
        if (field_6065[arg0] === undefined) {
            (field_6065[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            (vec3.method_597 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6063) => number[]) & typeof vec3.method_597)(
                arg3,
                arg2,
                field_6063
            );
            (vec3.method_597 as ((arg0: number[], arg1: typeof field_6063, arg2: typeof arg3) => number[]) & typeof vec3.method_597)(
                arg2,
                field_6063,
                arg3
            );
            (field_6064[arg0] as { method_3407: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_3664: unknown[];
                    field_3665: Float32Array<ArrayBufferLike>;
                    field_3666: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3664: [field_6065[arg0][0], field_6065[arg0][1], arg3, arg2],
                field_3665: field_6065[arg0][2],
                field_3666: arg4
            });
            field_6065[arg0] = undefined;
        }
    }
});

// 783 obf: bootstrap.qk._lwq
SplineManager.method_1710 = (arg0: number): number => {
    return field_6066[arg0];
};

// 783 obf: bootstrap.qk._lwr
Object.defineProperty(SplineManager, 'method_1711', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_6064[arg0];
    }
});
