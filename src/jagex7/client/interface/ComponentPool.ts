import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 855 obf: bootstrap.bmj.e

// 855 obf: bootstrap.bmj.e

// Candidate method: _bg = init

// 855 obf: bootstrap.bmj.a
const field_6013 = false;
// 855 obf: bootstrap.bmj.c
const field_6014 = 10;
// 855 obf: bootstrap.bmj.q
const field_6015 = 5;
// 855 obf: bootstrap.bmj.b
const field_6016 = 100;
// 855 obf: bootstrap.bmj.h
const field_6017 = 500;
// 855 obf: bootstrap.bmj.d
const field_6018 = 300;

// 855 obf: bootstrap.bmj.m
const field_6019 = 0;
// 855 obf: bootstrap.bmj.k
const field_6020 = new Array<{
    // 855 obf: bootstrap.bmj.e._ul
    field_3445: number;
    // 855 obf: bootstrap.bmj.e._um
    field_3446: unknown[];
    // 855 obf: bootstrap.bmj.e._del
    field_3447: number;
    // 855 obf: bootstrap.bmj.e._den
    field_3448: number;
    // 855 obf: bootstrap.bmj.e._deo
    field_3449: unknown;
    // 855 obf: bootstrap.bmj.e._dep
    method_3239: unknown;
}>(5);
// 855 obf: bootstrap.bmj.g
const field_6021 = new ArrayQueue(false);

// 855 obf: bootstrap.bmj.e
const method_4833 = function initializeComponentPoolEInstance(
    this: {
        // 855 obf: bootstrap.bmj.e._ul
        field_3445: number;
        // 855 obf: bootstrap.bmj.e._um
        field_3446: unknown[];
        // 855 obf: bootstrap.bmj.e._del
        field_3447: number;
        // 855 obf: bootstrap.bmj.e._den
        field_3448: number;
        // 855 obf: bootstrap.bmj.e._deo
        field_3449: unknown;
        // 855 obf: bootstrap.bmj.e._dep
        method_3239: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3445 = arg0;
    this.field_3446 = new Array<unknown>(arg0);
    this.field_3447 = 0;
    this.field_3448 = 0;
    this.field_3449 = arg1;
    this.method_3239 = arg2;
} as {
    // 855 obf: bootstrap.bmj.e.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 855 obf: bootstrap.bmj.e._ul
        field_3445: number;
        // 855 obf: bootstrap.bmj.e._um
        field_3446: unknown[];
        // 855 obf: bootstrap.bmj.e._del
        field_3447: number;
        // 855 obf: bootstrap.bmj.e._den
        field_3448: number;
        // 855 obf: bootstrap.bmj.e._deo
        field_3449: unknown;
        // 855 obf: bootstrap.bmj.e._dep
        method_3239: unknown;
    };

    // 855 obf: bootstrap.bmj.e.<init>
    (
        this: {
            // 855 obf: bootstrap.bmj.e._ul
            field_3445: number;
            // 855 obf: bootstrap.bmj.e._um
            field_3446: unknown[];
            // 855 obf: bootstrap.bmj.e._del
            field_3447: number;
            // 855 obf: bootstrap.bmj.e._den
            field_3448: number;
            // 855 obf: bootstrap.bmj.e._deo
            field_3449: unknown;
            // 855 obf: bootstrap.bmj.e._dep
            method_3239: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 855 mapped synthetic member
    prototype: object;
};

// 855 obf: bootstrap.bmj.o
const method_4834 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6020 === undefined) {
        throw new Error('862 ');
    }
    if (field_6020[arg5] === undefined) {
        throw new Error('863 ' + arg5);
    }
    const var1 = field_6020[arg5];
    if (var1.field_3446[var1.field_3447] === undefined) {
        method_4835(arg5);
        return method_4834(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3446[var1.field_3447];
    (var2 as { method_2221: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_2221(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3446[var1.field_3447++] = undefined;
    var1.field_3447 = var1.field_3447 % var1.field_3446.length;
    return var2;
};

// 855 obf: bootstrap.bmj.j
const method_4835 = (arg0: number): void => {
    if (field_6020 === undefined) {
        throw new Error('864 ');
    }
    if (field_6020[arg0] === undefined) {
        throw new Error('865 ' + arg0);
    }
    const var1 = field_6020[arg0];
    const var2 = new Array<unknown>(var1.field_3445);
    var1.field_3446 = var2.concat(var1.field_3446);
    for (let var3 = 0; var3 < var1.field_3445; var3++) {
        var1.field_3446[var3] = new (
            var1.field_3449 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3239 !== undefined) {
            (var1.method_3239 as ((arg0: unknown) => void) & typeof var1.method_3239)(var1.field_3446[var3]);
        }
    }
    var1.field_3447 = 0;
    var1.field_3448 = var1.field_3445;
    if (field_6013) {
        (console as typeof console & { method_3240: (arg0: string) => void }).method_3240(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3446.length
        );
    }
};

// 855 obf: bootstrap.bmj.i
// 855 obf: bootstrap.bmj
export class ComponentPool {
    private constructor() {}

    // 855 obf: bootstrap.bmj._dej
    static method_3238(): number {
        return field_6021.method_449();
    }

    // 855 obf: bootstrap.bmj._bg
    static method_1(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6020[ComponentType.field_711] = new method_4833(
            field_6014,
            arg0(ComponentType.field_711, 0),
            arg1(ComponentType.field_711, 0)
        );
        field_6020[ComponentType.field_1621] = new method_4833(
            field_6015,
            arg0(ComponentType.field_1621, 0),
            arg1(ComponentType.field_1621, 0)
        );
        field_6020[ComponentType.field_1618] = new method_4833(
            field_6016,
            arg0(ComponentType.field_1618, 0),
            arg1(ComponentType.field_1618, 0)
        );
        field_6020[ComponentType.field_1620] = new method_4833(
            field_6017,
            arg0(ComponentType.field_1620, 0),
            arg1(ComponentType.field_1620, 0)
        );
        field_6020[ComponentType.field_1619] = new method_4833(
            field_6018,
            arg0(ComponentType.field_1619, 0),
            arg1(ComponentType.field_1619, 0)
        );

        for (let var1 = 0; var1 < field_6020.length; var1++) {
            if (field_6020[var1] === undefined) {
                continue;
            }
            const var2: {
                // 855 obf: bootstrap.bmj.e._ul
                field_3445: number;
                // 855 obf: bootstrap.bmj.e._um
                field_3446: unknown[];
                // 855 obf: bootstrap.bmj.e._del
                field_3447: number;
                // 855 obf: bootstrap.bmj.e._den
                field_3448: number;
                // 855 obf: bootstrap.bmj.e._deo
                field_3449: unknown;
                // 855 obf: bootstrap.bmj.e._dep
                method_3239: unknown;
            } = field_6020[var1];
            for (let var3 = 0; var3 < var2.field_3445; var3++) {
                var2.field_3446[var3] = new (
                    var2.field_3449 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3239 !== undefined) {
                    (var2.method_3239 as ((arg0: unknown) => void) & typeof var2.method_3239)(var2.field_3446[var3]);
                }
            }
        }
    }

    // 855 obf: bootstrap.bmj._deq
    static readonly method_1247: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4834;

    // 855 obf: bootstrap.bmj._des
    static method_2841(arg0: unknown): void {
        field_6021.method_1502(arg0);
    }

    // 855 obf: bootstrap.bmj._pn
    static service(): void {
        while (true) {
            const var1 = field_6021.method_1503();
            if (var1 === undefined) {
                break;
            }
            if (field_6020 === undefined) {
                throw new Error('866 ');
            }
            const var2 = (var1 as typeof var1 & { method_1145: () => unknown }).method_1145();
            if (field_6020[var2 as number] === undefined) {
                throw new Error('867 ' + var2);
            }
            const var3 = field_6020[var2 as number];
            if (var3.field_3446[var3.field_3448] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_2223: () => void }).method_2223();
            var3.field_3446[var3.field_3448++] = var1;
            var3.field_3448 = var3.field_3448 % var3.field_3446.length;
        }
    }
}
