import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 780 obf: bootstrap.bld.e

// 780 obf: bootstrap.bld.e

// Candidate method: _bi = init

// 780 obf: bootstrap.bld.a
const field_5557 = false;
// 780 obf: bootstrap.bld.c
const field_5558 = 10;
// 780 obf: bootstrap.bld.o
const field_5559 = 5;
// 780 obf: bootstrap.bld.b
const field_5560 = 100;
// 780 obf: bootstrap.bld.g
const field_5561 = 500;
// 780 obf: bootstrap.bld.d
const field_5562 = 300;

// 780 obf: bootstrap.bld.k
const field_5563 = 0;
// 780 obf: bootstrap.bld.j
const field_5564 = new Array<{
    // 780 obf: bootstrap.bld.e._uk
    field_3051: number;
    // 780 obf: bootstrap.bld.e._um
    field_3052: unknown[];
    // 780 obf: bootstrap.bld.e._dfb
    field_3053: number;
    // 780 obf: bootstrap.bld.e._dfc
    field_3054: number;
    // 780 obf: bootstrap.bld.e._dfd
    field_3055: unknown;
    // 780 obf: bootstrap.bld.e._dfe
    method_2596: unknown;
}>(5);
// 780 obf: bootstrap.bld.f
const field_5565 = new ArrayQueue(false);

// 780 obf: bootstrap.bld.e
const method_4500 = function initializeComponentPoolEInstance(
    this: {
        // 780 obf: bootstrap.bld.e._uk
        field_3051: number;
        // 780 obf: bootstrap.bld.e._um
        field_3052: unknown[];
        // 780 obf: bootstrap.bld.e._dfb
        field_3053: number;
        // 780 obf: bootstrap.bld.e._dfc
        field_3054: number;
        // 780 obf: bootstrap.bld.e._dfd
        field_3055: unknown;
        // 780 obf: bootstrap.bld.e._dfe
        method_2596: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3051 = arg0;
    this.field_3052 = new Array<unknown>(arg0);
    this.field_3053 = 0;
    this.field_3054 = 0;
    this.field_3055 = arg1;
    this.method_2596 = arg2;
} as {
    // 780 obf: bootstrap.bld.e.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 780 obf: bootstrap.bld.e._uk
        field_3051: number;
        // 780 obf: bootstrap.bld.e._um
        field_3052: unknown[];
        // 780 obf: bootstrap.bld.e._dfb
        field_3053: number;
        // 780 obf: bootstrap.bld.e._dfc
        field_3054: number;
        // 780 obf: bootstrap.bld.e._dfd
        field_3055: unknown;
        // 780 obf: bootstrap.bld.e._dfe
        method_2596: unknown;
    };

    // 780 obf: bootstrap.bld.e.<init>
    (
        this: {
            // 780 obf: bootstrap.bld.e._uk
            field_3051: number;
            // 780 obf: bootstrap.bld.e._um
            field_3052: unknown[];
            // 780 obf: bootstrap.bld.e._dfb
            field_3053: number;
            // 780 obf: bootstrap.bld.e._dfc
            field_3054: number;
            // 780 obf: bootstrap.bld.e._dfd
            field_3055: unknown;
            // 780 obf: bootstrap.bld.e._dfe
            method_2596: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 780 mapped synthetic member
    prototype: object;
};

// 780 obf: bootstrap.bld.n
const method_4501 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_5564 === undefined) {
        throw new Error('697 ');
    }
    if (field_5564[arg5] === undefined) {
        throw new Error('698 ' + arg5);
    }
    const var1 = field_5564[arg5];
    if (var1.field_3052[var1.field_3053] === undefined) {
        method_4502(arg5);
        return method_4501(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3052[var1.field_3053];
    (var2 as { method_1765: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1765(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3052[var1.field_3053++] = undefined;
    var1.field_3053 = var1.field_3053 % var1.field_3052.length;
    return var2;
};

// 780 obf: bootstrap.bld.i
const method_4502 = (arg0: number): void => {
    if (field_5564 === undefined) {
        throw new Error('699 ');
    }
    if (field_5564[arg0] === undefined) {
        throw new Error('700 ' + arg0);
    }
    const var1 = field_5564[arg0];
    const var2 = new Array<unknown>(var1.field_3051);
    var1.field_3052 = var2.concat(var1.field_3052);
    for (let var3 = 0; var3 < var1.field_3051; var3++) {
        var1.field_3052[var3] = new (
            var1.field_3055 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_2596 !== undefined) {
            (var1.method_2596 as ((arg0: unknown) => void) & typeof var1.method_2596)(var1.field_3052[var3]);
        }
    }
    var1.field_3053 = 0;
    var1.field_3054 = var1.field_3051;
    if (field_5557) {
        (console as typeof console & { method_2597: (arg0: string) => void }).method_2597(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3052.length
        );
    }
};

// 780 obf: bootstrap.bld.h
// 780 obf: bootstrap.bld
export class ComponentPool {
    private constructor() {}

    // 780 obf: bootstrap.bld._dez
    static method_2595(): number {
        return field_5565.method_515();
    }

    // 780 obf: bootstrap.bld._bi
    static method_7(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_5564[ComponentType.field_781] = new method_4500(
            field_5558,
            arg0(ComponentType.field_781, 0),
            arg1(ComponentType.field_781, 0)
        );
        field_5564[ComponentType.field_2125] = new method_4500(
            field_5559,
            arg0(ComponentType.field_2125, 0),
            arg1(ComponentType.field_2125, 0)
        );
        field_5564[ComponentType.field_2122] = new method_4500(
            field_5560,
            arg0(ComponentType.field_2122, 0),
            arg1(ComponentType.field_2122, 0)
        );
        field_5564[ComponentType.field_2124] = new method_4500(
            field_5561,
            arg0(ComponentType.field_2124, 0),
            arg1(ComponentType.field_2124, 0)
        );
        field_5564[ComponentType.field_2123] = new method_4500(
            field_5562,
            arg0(ComponentType.field_2123, 0),
            arg1(ComponentType.field_2123, 0)
        );

        for (let var1 = 0; var1 < field_5564.length; var1++) {
            if (field_5564[var1] === undefined) {
                continue;
            }
            const var2: {
                // 780 obf: bootstrap.bld.e._uk
                field_3051: number;
                // 780 obf: bootstrap.bld.e._um
                field_3052: unknown[];
                // 780 obf: bootstrap.bld.e._dfb
                field_3053: number;
                // 780 obf: bootstrap.bld.e._dfc
                field_3054: number;
                // 780 obf: bootstrap.bld.e._dfd
                field_3055: unknown;
                // 780 obf: bootstrap.bld.e._dfe
                method_2596: unknown;
            } = field_5564[var1];
            for (let var3 = 0; var3 < var2.field_3051; var3++) {
                var2.field_3052[var3] = new (
                    var2.field_3055 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_2596 !== undefined) {
                    (var2.method_2596 as ((arg0: unknown) => void) & typeof var2.method_2596)(var2.field_3052[var3]);
                }
            }
        }
    }

    // 780 obf: bootstrap.bld._dfg
    static readonly method_2503: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4501;

    // 780 obf: bootstrap.bld._dfh
    static method_2421(arg0: unknown): void {
        field_5565.method_2592(arg0);
    }

    // 780 obf: bootstrap.bld._oy
    static method_452(): void {
        while (true) {
            const var1 = field_5565.method_2593();
            if (var1 === undefined) {
                break;
            }
            if (field_5564 === undefined) {
                throw new Error('701 ');
            }
            const var2 = (var1 as typeof var1 & { method_1099: () => unknown }).method_1099();
            if (field_5564[var2 as number] === undefined) {
                throw new Error('702 ' + var2);
            }
            const var3 = field_5564[var2 as number];
            if (var3.field_3052[var3.field_3054] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_1766: () => void }).method_1766();
            var3.field_3052[var3.field_3054++] = var1;
            var3.field_3054 = var3.field_3054 % var3.field_3052.length;
        }
    }
}
