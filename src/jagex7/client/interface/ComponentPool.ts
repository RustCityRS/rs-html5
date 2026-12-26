import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 831 obf: bootstrap.cq.i

// 831 obf: bootstrap.cq.i

// Candidate method: _bg = init

// 831 obf: bootstrap.cq.a
const field_6442 = false;
// 831 obf: bootstrap.cq.g
const field_6443 = 10;
// 831 obf: bootstrap.cq.q
const field_6444 = 5;
// 831 obf: bootstrap.cq.d
const field_6445 = 100;
// 831 obf: bootstrap.cq.k
const field_6446 = 500;
// 831 obf: bootstrap.cq.h
const field_6447 = 300;

// 831 obf: bootstrap.cq.b
const field_6448 = 0;
// 831 obf: bootstrap.cq.o
const field_6449 = new Array<{
    // 831 obf: bootstrap.cq.i._vc
    field_4048: number;
    // 831 obf: bootstrap.cq.i._ve
    field_4049: unknown[];
    // 831 obf: bootstrap.cq.i._dhc
    field_4050: number;
    // 831 obf: bootstrap.cq.i._dhe
    field_4051: number;
    // 831 obf: bootstrap.cq.i._dhf
    field_4052: unknown;
    // 831 obf: bootstrap.cq.i._dhh
    method_3634: unknown;
}>(5);
// 831 obf: bootstrap.cq.j
const field_6450 = new ArrayQueue(false);

// 831 obf: bootstrap.cq.i
const method_4965 = function initializeComponentPoolIInstance(
    this: {
        // 831 obf: bootstrap.cq.i._vc
        field_4048: number;
        // 831 obf: bootstrap.cq.i._ve
        field_4049: unknown[];
        // 831 obf: bootstrap.cq.i._dhc
        field_4050: number;
        // 831 obf: bootstrap.cq.i._dhe
        field_4051: number;
        // 831 obf: bootstrap.cq.i._dhf
        field_4052: unknown;
        // 831 obf: bootstrap.cq.i._dhh
        method_3634: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_4048 = arg0;
    this.field_4049 = new Array<unknown>(arg0);
    this.field_4050 = 0;
    this.field_4051 = 0;
    this.field_4052 = arg1;
    this.method_3634 = arg2;
} as {
    // 831 obf: bootstrap.cq.i.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 831 obf: bootstrap.cq.i._vc
        field_4048: number;
        // 831 obf: bootstrap.cq.i._ve
        field_4049: unknown[];
        // 831 obf: bootstrap.cq.i._dhc
        field_4050: number;
        // 831 obf: bootstrap.cq.i._dhe
        field_4051: number;
        // 831 obf: bootstrap.cq.i._dhf
        field_4052: unknown;
        // 831 obf: bootstrap.cq.i._dhh
        method_3634: unknown;
    };

    // 831 obf: bootstrap.cq.i.<init>
    (
        this: {
            // 831 obf: bootstrap.cq.i._vc
            field_4048: number;
            // 831 obf: bootstrap.cq.i._ve
            field_4049: unknown[];
            // 831 obf: bootstrap.cq.i._dhc
            field_4050: number;
            // 831 obf: bootstrap.cq.i._dhe
            field_4051: number;
            // 831 obf: bootstrap.cq.i._dhf
            field_4052: unknown;
            // 831 obf: bootstrap.cq.i._dhh
            method_3634: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 831 mapped synthetic member
    prototype: object;
};

// 831 obf: bootstrap.cq.e
const method_4966 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6449 === undefined) {
        throw new Error('71 ');
    }
    if (field_6449[arg5] === undefined) {
        throw new Error('72 ' + arg5);
    }
    const var1 = field_6449[arg5];
    if (var1.field_4049[var1.field_4050] === undefined) {
        method_4967(arg5);
        return method_4966(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_4049[var1.field_4050];
    (var2 as { method_2504: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_2504(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_4049[var1.field_4050++] = undefined;
    var1.field_4050 = var1.field_4050 % var1.field_4049.length;
    return var2;
};

// 831 obf: bootstrap.cq.n
const method_4967 = (arg0: number): void => {
    if (field_6449 === undefined) {
        throw new Error('73 ');
    }
    if (field_6449[arg0] === undefined) {
        throw new Error('74 ' + arg0);
    }
    const var1 = field_6449[arg0];
    const var2 = new Array<unknown>(var1.field_4048);
    var1.field_4049 = var2.concat(var1.field_4049);
    for (let var3 = 0; var3 < var1.field_4048; var3++) {
        var1.field_4049[var3] = new (
            var1.field_4052 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3634 !== undefined) {
            (var1.method_3634 as ((arg0: unknown) => void) & typeof var1.method_3634)(var1.field_4049[var3]);
        }
    }
    var1.field_4050 = 0;
    var1.field_4051 = var1.field_4048;
    if (field_6442) {
        (console as typeof console & { method_3635: (arg0: string) => void }).method_3635(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_4049.length
        );
    }
};

// 831 obf: bootstrap.cq.m
// 831 obf: bootstrap.cq
export class ComponentPool {
    private constructor() {}

    // 831 obf: bootstrap.cq._dha
    static method_3633(): number {
        return field_6450.method_155();
    }

    // 831 obf: bootstrap.cq._bg
    static method_21(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6449[ComponentType.field_988] = new method_4965(
            field_6443,
            arg0(ComponentType.field_988, 0),
            arg1(ComponentType.field_988, 0)
        );
        field_6449[ComponentType.field_2023] = new method_4965(
            field_6444,
            arg0(ComponentType.field_2023, 0),
            arg1(ComponentType.field_2023, 0)
        );
        field_6449[ComponentType.field_2745] = new method_4965(
            field_6445,
            arg0(ComponentType.field_2745, 0),
            arg1(ComponentType.field_2745, 0)
        );
        field_6449[ComponentType.field_2747] = new method_4965(
            field_6446,
            arg0(ComponentType.field_2747, 0),
            arg1(ComponentType.field_2747, 0)
        );
        field_6449[ComponentType.field_2746] = new method_4965(
            field_6447,
            arg0(ComponentType.field_2746, 0),
            arg1(ComponentType.field_2746, 0)
        );

        for (let var1 = 0; var1 < field_6449.length; var1++) {
            if (field_6449[var1] === undefined) {
                continue;
            }
            const var2: {
                // 831 obf: bootstrap.cq.i._vc
                field_4048: number;
                // 831 obf: bootstrap.cq.i._ve
                field_4049: unknown[];
                // 831 obf: bootstrap.cq.i._dhc
                field_4050: number;
                // 831 obf: bootstrap.cq.i._dhe
                field_4051: number;
                // 831 obf: bootstrap.cq.i._dhf
                field_4052: unknown;
                // 831 obf: bootstrap.cq.i._dhh
                method_3634: unknown;
            } = field_6449[var1];
            for (let var3 = 0; var3 < var2.field_4048; var3++) {
                var2.field_4049[var3] = new (
                    var2.field_4052 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3634 !== undefined) {
                    (var2.method_3634 as ((arg0: unknown) => void) & typeof var2.method_3634)(var2.field_4049[var3]);
                }
            }
        }
    }

    // 831 obf: bootstrap.cq._dhi
    static readonly method_1917: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4966;

    // 831 obf: bootstrap.cq._dhk
    static method_2611(arg0: unknown): void {
        field_6450.method_1199(arg0);
    }

    // 831 obf: bootstrap.cq._pz
    static service(): void {
        while (true) {
            const var1 = field_6450.method_1200();
            if (var1 === undefined) {
                break;
            }
            if (field_6449 === undefined) {
                throw new Error('75 ');
            }
            const var2 = (var1 as typeof var1 & { method_1163: () => unknown }).method_1163();
            if (field_6449[var2 as number] === undefined) {
                throw new Error('76 ' + var2);
            }
            const var3 = field_6449[var2 as number];
            if (var3.field_4049[var3.field_4051] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_2506: () => void }).method_2506();
            var3.field_4049[var3.field_4051++] = var1;
            var3.field_4051 = var3.field_4051 % var3.field_4049.length;
        }
    }
}
