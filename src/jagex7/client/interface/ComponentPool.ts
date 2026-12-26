import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 822 obf: bootstrap.wb.h

// 822 obf: bootstrap.wb.h

// Candidate method: _bg = init

// 822 obf: bootstrap.wb.a
const field_6180 = false;
// 822 obf: bootstrap.wb.c
const field_6181 = 10;
// 822 obf: bootstrap.wb.q
const field_6182 = 5;
// 822 obf: bootstrap.wb.b
const field_6183 = 100;
// 822 obf: bootstrap.wb.j
const field_6184 = 500;
// 822 obf: bootstrap.wb.e
const field_6185 = 300;

// 822 obf: bootstrap.wb.d
const field_6186 = 0;
// 822 obf: bootstrap.wb.o
const field_6187 = new Array<{
    // 822 obf: bootstrap.wb.h._ug
    field_3475: number;
    // 822 obf: bootstrap.wb.h._uj
    field_3476: unknown[];
    // 822 obf: bootstrap.wb.h._dgz
    field_3477: number;
    // 822 obf: bootstrap.wb.h._dha
    field_3478: number;
    // 822 obf: bootstrap.wb.h._dhc
    field_3479: unknown;
    // 822 obf: bootstrap.wb.h._dhe
    method_3309: unknown;
}>(5);
// 822 obf: bootstrap.wb.i
const field_6188 = new ArrayQueue(false);

// 822 obf: bootstrap.wb.h
const method_4857 = function initializeComponentPoolHInstance(
    this: {
        // 822 obf: bootstrap.wb.h._ug
        field_3475: number;
        // 822 obf: bootstrap.wb.h._uj
        field_3476: unknown[];
        // 822 obf: bootstrap.wb.h._dgz
        field_3477: number;
        // 822 obf: bootstrap.wb.h._dha
        field_3478: number;
        // 822 obf: bootstrap.wb.h._dhc
        field_3479: unknown;
        // 822 obf: bootstrap.wb.h._dhe
        method_3309: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3475 = arg0;
    this.field_3476 = new Array<unknown>(arg0);
    this.field_3477 = 0;
    this.field_3478 = 0;
    this.field_3479 = arg1;
    this.method_3309 = arg2;
} as {
    // 822 obf: bootstrap.wb.h.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 822 obf: bootstrap.wb.h._ug
        field_3475: number;
        // 822 obf: bootstrap.wb.h._uj
        field_3476: unknown[];
        // 822 obf: bootstrap.wb.h._dgz
        field_3477: number;
        // 822 obf: bootstrap.wb.h._dha
        field_3478: number;
        // 822 obf: bootstrap.wb.h._dhc
        field_3479: unknown;
        // 822 obf: bootstrap.wb.h._dhe
        method_3309: unknown;
    };

    // 822 obf: bootstrap.wb.h.<init>
    (
        this: {
            // 822 obf: bootstrap.wb.h._ug
            field_3475: number;
            // 822 obf: bootstrap.wb.h._uj
            field_3476: unknown[];
            // 822 obf: bootstrap.wb.h._dgz
            field_3477: number;
            // 822 obf: bootstrap.wb.h._dha
            field_3478: number;
            // 822 obf: bootstrap.wb.h._dhc
            field_3479: unknown;
            // 822 obf: bootstrap.wb.h._dhe
            method_3309: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 822 mapped synthetic member
    prototype: object;
};

// 822 obf: bootstrap.wb.k
const method_4858 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6187 === undefined) {
        throw new Error('808 ');
    }
    if (field_6187[arg5] === undefined) {
        throw new Error('809 ' + arg5);
    }
    const var1 = field_6187[arg5];
    if (var1.field_3476[var1.field_3477] === undefined) {
        method_4859(arg5);
        return method_4858(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3476[var1.field_3477];
    (var2 as { method_2862: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_2862(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3476[var1.field_3477++] = undefined;
    var1.field_3477 = var1.field_3477 % var1.field_3476.length;
    return var2;
};

// 822 obf: bootstrap.wb.n
const method_4859 = (arg0: number): void => {
    if (field_6187 === undefined) {
        throw new Error('810 ');
    }
    if (field_6187[arg0] === undefined) {
        throw new Error('811 ' + arg0);
    }
    const var1 = field_6187[arg0];
    const var2 = new Array<unknown>(var1.field_3475);
    var1.field_3476 = var2.concat(var1.field_3476);
    for (let var3 = 0; var3 < var1.field_3475; var3++) {
        var1.field_3476[var3] = new (
            var1.field_3479 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3309 !== undefined) {
            (var1.method_3309 as ((arg0: unknown) => void) & typeof var1.method_3309)(var1.field_3476[var3]);
        }
    }
    var1.field_3477 = 0;
    var1.field_3478 = var1.field_3475;
    if (field_6180) {
        (console as typeof console & { method_3310: (arg0: string) => void }).method_3310(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3476.length
        );
    }
};

// 822 obf: bootstrap.wb.m
// 822 obf: bootstrap.wb
export class ComponentPool {
    private constructor() {}

    // 822 obf: bootstrap.wb._dgy
    static method_3308(): number {
        return field_6188.method_481();
    }

    // 822 obf: bootstrap.wb._bg
    static method_1(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6187[ComponentType.field_464] = new method_4857(
            field_6181,
            arg0(ComponentType.field_464, 0),
            arg1(ComponentType.field_464, 0)
        );
        field_6187[ComponentType.field_2921] = new method_4857(
            field_6182,
            arg0(ComponentType.field_2921, 0),
            arg1(ComponentType.field_2921, 0)
        );
        field_6187[ComponentType.field_3123] = new method_4857(
            field_6183,
            arg0(ComponentType.field_3123, 0),
            arg1(ComponentType.field_3123, 0)
        );
        field_6187[ComponentType.field_3125] = new method_4857(
            field_6184,
            arg0(ComponentType.field_3125, 0),
            arg1(ComponentType.field_3125, 0)
        );
        field_6187[ComponentType.field_3124] = new method_4857(
            field_6185,
            arg0(ComponentType.field_3124, 0),
            arg1(ComponentType.field_3124, 0)
        );

        for (let var1 = 0; var1 < field_6187.length; var1++) {
            if (field_6187[var1] === undefined) {
                continue;
            }
            const var2: {
                // 822 obf: bootstrap.wb.h._ug
                field_3475: number;
                // 822 obf: bootstrap.wb.h._uj
                field_3476: unknown[];
                // 822 obf: bootstrap.wb.h._dgz
                field_3477: number;
                // 822 obf: bootstrap.wb.h._dha
                field_3478: number;
                // 822 obf: bootstrap.wb.h._dhc
                field_3479: unknown;
                // 822 obf: bootstrap.wb.h._dhe
                method_3309: unknown;
            } = field_6187[var1];
            for (let var3 = 0; var3 < var2.field_3475; var3++) {
                var2.field_3476[var3] = new (
                    var2.field_3479 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3309 !== undefined) {
                    (var2.method_3309 as ((arg0: unknown) => void) & typeof var2.method_3309)(var2.field_3476[var3]);
                }
            }
        }
    }

    // 822 obf: bootstrap.wb._dhf
    static readonly method_3218: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4858;

    // 822 obf: bootstrap.wb._dhg
    static method_3061(arg0: unknown): void {
        field_6188.method_1400(arg0);
    }

    // 822 obf: bootstrap.wb._pj
    static service(): void {
        while (true) {
            const var1 = field_6188.method_1401();
            if (var1 === undefined) {
                break;
            }
            if (field_6187 === undefined) {
                throw new Error('812 ');
            }
            const var2 = (var1 as typeof var1 & { method_24: () => unknown }).method_24();
            if (field_6187[var2 as number] === undefined) {
                throw new Error('813 ' + var2);
            }
            const var3 = field_6187[var2 as number];
            if (var3.field_3476[var3.field_3478] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_2864: () => void }).method_2864();
            var3.field_3476[var3.field_3478++] = var1;
            var3.field_3478 = var3.field_3478 % var3.field_3476.length;
        }
    }
}
