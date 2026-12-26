import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

// 858 obf: bootstrap.byp.a
// 858 obf: bootstrap.byp
export class SplineManager {
    private constructor() {}

    // 858 obf: bootstrap.byp._mlq
    static field_1970: number = 2;

    // 858 obf: bootstrap.byp._mlr
    static field_1971: number;

    // 858 obf: bootstrap.byp._mls
    static method_2332: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.byp._mlu
    static method_2333: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown) => undefined;

    // 858 obf: bootstrap.byp._mma
    static method_2334: (arg0: number) => number;

    // 858 obf: bootstrap.byp._mmc
    static method_2335: (arg0: number) => BSplineCubic | undefined;
}
// 858 obf: bootstrap.byp.e
const field_4266 = SplineManager.field_1970;
// 858 obf: bootstrap.byp._mlr
SplineManager.field_1971 = 65535;
// 858 obf: bootstrap.byp.d
const field_4267 = vec3.create();
// 858 obf: bootstrap.byp.c
const field_4268 = new Array<{ method_2225: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | undefined>(field_4266);
// 858 obf: bootstrap.byp.b
const field_4269 = new Array<Float32Array[] | undefined>(field_4266);
// 858 obf: bootstrap.byp.g
const field_4270 = new Array<number>();

// 858 obf: bootstrap.byp._mls
SplineManager.method_2332 = (arg0: number, arg1: number): void => {
    if (arg0 >= 0 && arg0 < SplineManager.field_1970) {
        if (arg1 < 2) {
            throw new Error('1343 ' + arg1);
        }
        field_4268[arg0] = undefined;
        field_4270[arg0] = arg1;
    }
};

// 858 obf: bootstrap.byp._mlu
Object.defineProperty(SplineManager, 'method_2333', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: number,
        arg1: number,
        arg2: number[] | Float32Array<ArrayBufferLike>,
        arg3: number[] | Float32Array<ArrayBufferLike>,
        arg4: unknown
    ) => {
        if (arg0 < 0 || arg0 >= SplineManager.field_1970) {
            return;
        }
        if (arg1 < 0 || arg1 >= field_4270[arg0]) {
            return;
        }
        if (field_4268[arg0] !== undefined) {
            vec3.subtract(arg3, arg2, field_4267);

            vec3.subtract(arg2, field_4267, arg3);
            field_4268[arg0].method_2225(arg2, arg3, arg4);
            return;
        }
        if (field_4269[arg0] === undefined) {
            (field_4269[arg0] as Float32Array<ArrayBufferLike>[] | unknown[] | undefined) = [vec3.create(arg2), vec3.create(arg3), arg4];
        } else {
            vec3.subtract(arg3, arg2, field_4267);

            vec3.subtract(arg2, field_4267, arg3);
            (field_4268[arg0] as { method_2225: (arg0: unknown, arg1: unknown, arg2: unknown) => void } | BSplineCubic | undefined) = (
                BSplineCubic as ((arg0: {
                    field_1936: unknown[];
                    field_1937: Float32Array<ArrayBufferLike>;
                    field_1938: unknown;
                }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_1936: [field_4269[arg0][0], field_4269[arg0][1], arg3, arg2],
                field_1937: field_4269[arg0][2],
                field_1938: arg4
            });
            field_4269[arg0] = undefined;
        }
    }
});

// 858 obf: bootstrap.byp._mma
SplineManager.method_2334 = (arg0: number): number => {
    return field_4270[arg0];
};

// 858 obf: bootstrap.byp._mmc
Object.defineProperty(SplineManager, 'method_2335', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number) => {
        return field_4268[arg0];
    }
});
