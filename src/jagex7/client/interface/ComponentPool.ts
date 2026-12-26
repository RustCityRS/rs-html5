import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 789 obf: bootstrap.hj.e

// 789 obf: bootstrap.hj.e

// Candidate method: _bi = init

// 789 obf: bootstrap.hj.a
const field_6140 = false;
// 789 obf: bootstrap.hj.c
const field_6141 = 10;
// 789 obf: bootstrap.hj.o
const field_6142 = 5;
// 789 obf: bootstrap.hj.b
const field_6143 = 100;
// 789 obf: bootstrap.hj.g
const field_6144 = 500;
// 789 obf: bootstrap.hj.d
const field_6145 = 300;

// 789 obf: bootstrap.hj.n
const field_6146 = 0;
// 789 obf: bootstrap.hj.m
const field_6147 = new Array<{
    // 789 obf: bootstrap.hj.e._ub
    field_3807: number;
    // 789 obf: bootstrap.hj.e._ud
    field_3808: unknown[];
    // 789 obf: bootstrap.hj.e._dgb
    field_3809: number;
    // 789 obf: bootstrap.hj.e._dgd
    field_3810: number;
    // 789 obf: bootstrap.hj.e._dge
    field_3811: unknown;
    // 789 obf: bootstrap.hj.e._dgf
    method_3477: unknown;
}>(5);
// 789 obf: bootstrap.hj.f
const field_6148 = new ArrayQueue(false);

// 789 obf: bootstrap.hj.e
const method_4789 = function initializeComponentPoolEInstance(
    this: {
        // 789 obf: bootstrap.hj.e._ub
        field_3807: number;
        // 789 obf: bootstrap.hj.e._ud
        field_3808: unknown[];
        // 789 obf: bootstrap.hj.e._dgb
        field_3809: number;
        // 789 obf: bootstrap.hj.e._dgd
        field_3810: number;
        // 789 obf: bootstrap.hj.e._dge
        field_3811: unknown;
        // 789 obf: bootstrap.hj.e._dgf
        method_3477: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3807 = arg0;
    this.field_3808 = new Array<unknown>(arg0);
    this.field_3809 = 0;
    this.field_3810 = 0;
    this.field_3811 = arg1;
    this.method_3477 = arg2;
} as {
    // 789 obf: bootstrap.hj.e.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 789 obf: bootstrap.hj.e._ub
        field_3807: number;
        // 789 obf: bootstrap.hj.e._ud
        field_3808: unknown[];
        // 789 obf: bootstrap.hj.e._dgb
        field_3809: number;
        // 789 obf: bootstrap.hj.e._dgd
        field_3810: number;
        // 789 obf: bootstrap.hj.e._dge
        field_3811: unknown;
        // 789 obf: bootstrap.hj.e._dgf
        method_3477: unknown;
    };

    // 789 obf: bootstrap.hj.e.<init>
    (
        this: {
            // 789 obf: bootstrap.hj.e._ub
            field_3807: number;
            // 789 obf: bootstrap.hj.e._ud
            field_3808: unknown[];
            // 789 obf: bootstrap.hj.e._dgb
            field_3809: number;
            // 789 obf: bootstrap.hj.e._dgd
            field_3810: number;
            // 789 obf: bootstrap.hj.e._dge
            field_3811: unknown;
            // 789 obf: bootstrap.hj.e._dgf
            method_3477: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 789 mapped synthetic member
    prototype: object;
};

// 789 obf: bootstrap.hj.k
const method_4790 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6147 === undefined) {
        throw new Error('511 ');
    }
    if (field_6147[arg5] === undefined) {
        throw new Error('512 ' + arg5);
    }
    const var1 = field_6147[arg5];
    if (var1.field_3808[var1.field_3809] === undefined) {
        method_4791(arg5);
        return method_4790(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3808[var1.field_3809];
    (var2 as { method_3058: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_3058(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3808[var1.field_3809++] = undefined;
    var1.field_3809 = var1.field_3809 % var1.field_3808.length;
    return var2;
};

// 789 obf: bootstrap.hj.i
const method_4791 = (arg0: number): void => {
    if (field_6147 === undefined) {
        throw new Error('513 ');
    }
    if (field_6147[arg0] === undefined) {
        throw new Error('514 ' + arg0);
    }
    const var1 = field_6147[arg0];
    const var2 = new Array<unknown>(var1.field_3807);
    var1.field_3808 = var2.concat(var1.field_3808);
    for (let var3 = 0; var3 < var1.field_3807; var3++) {
        var1.field_3808[var3] = new (
            var1.field_3811 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3477 !== undefined) {
            (var1.method_3477 as ((arg0: unknown) => void) & typeof var1.method_3477)(var1.field_3808[var3]);
        }
    }
    var1.field_3809 = 0;
    var1.field_3810 = var1.field_3807;
    if (field_6140) {
        (console as typeof console & { method_3478: (arg0: string) => void }).method_3478(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3808.length
        );
    }
};

// 789 obf: bootstrap.hj.h
// 789 obf: bootstrap.hj
export class ComponentPool {
    private constructor() {}

    // 789 obf: bootstrap.hj._dfz
    static method_3476(): number {
        return field_6148.method_527();
    }

    // 789 obf: bootstrap.hj._bi
    static method_27(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6147[ComponentType.field_675] = new method_4789(
            field_6141,
            arg0(ComponentType.field_675, 0),
            arg1(ComponentType.field_675, 0)
        );
        field_6147[ComponentType.field_2249] = new method_4789(
            field_6142,
            arg0(ComponentType.field_2249, 0),
            arg1(ComponentType.field_2249, 0)
        );
        field_6147[ComponentType.field_2246] = new method_4789(
            field_6143,
            arg0(ComponentType.field_2246, 0),
            arg1(ComponentType.field_2246, 0)
        );
        field_6147[ComponentType.field_2248] = new method_4789(
            field_6144,
            arg0(ComponentType.field_2248, 0),
            arg1(ComponentType.field_2248, 0)
        );
        field_6147[ComponentType.field_2247] = new method_4789(
            field_6145,
            arg0(ComponentType.field_2247, 0),
            arg1(ComponentType.field_2247, 0)
        );

        for (let var1 = 0; var1 < field_6147.length; var1++) {
            if (field_6147[var1] === undefined) {
                continue;
            }
            const var2: {
                // 789 obf: bootstrap.hj.e._ub
                field_3807: number;
                // 789 obf: bootstrap.hj.e._ud
                field_3808: unknown[];
                // 789 obf: bootstrap.hj.e._dgb
                field_3809: number;
                // 789 obf: bootstrap.hj.e._dgd
                field_3810: number;
                // 789 obf: bootstrap.hj.e._dge
                field_3811: unknown;
                // 789 obf: bootstrap.hj.e._dgf
                method_3477: unknown;
            } = field_6147[var1];
            for (let var3 = 0; var3 < var2.field_3807; var3++) {
                var2.field_3808[var3] = new (
                    var2.field_3811 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3477 !== undefined) {
                    (var2.method_3477 as ((arg0: unknown) => void) & typeof var2.method_3477)(var2.field_3808[var3]);
                }
            }
        }
    }

    // 789 obf: bootstrap.hj._dgh
    static readonly method_2902: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4790;

    // 789 obf: bootstrap.hj._dgj
    static method_2644(arg0: unknown): void {
        field_6148.method_1388(arg0);
    }

    // 789 obf: bootstrap.hj._ph
    static method_138(): void {
        while (true) {
            const var1 = field_6148.method_1389();
            if (var1 === undefined) {
                break;
            }
            if (field_6147 === undefined) {
                throw new Error('515 ');
            }
            const var2 = (var1 as typeof var1 & { method_1072: () => unknown }).method_1072();
            if (field_6147[var2 as number] === undefined) {
                throw new Error('516 ' + var2);
            }
            const var3 = field_6147[var2 as number];
            if (var3.field_3808[var3.field_3810] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_3060: () => void }).method_3060();
            var3.field_3808[var3.field_3810++] = var1;
            var3.field_3810 = var3.field_3810 % var3.field_3808.length;
        }
    }
}
