import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 858 obf: bootstrap.vw.h

// 858 obf: bootstrap.vw.h

// Candidate method: _bf = init

// 858 obf: bootstrap.vw.b
const field_4344 = false;
// 858 obf: bootstrap.vw.e
const field_4345 = 10;
// 858 obf: bootstrap.vw.q
const field_4346 = 5;
// 858 obf: bootstrap.vw.d
const field_4347 = 100;
// 858 obf: bootstrap.vw.j
const field_4348 = 500;
// 858 obf: bootstrap.vw.g
const field_4349 = 300;

// 858 obf: bootstrap.vw.n
const field_4350 = 0;
// 858 obf: bootstrap.vw.o
const field_4351 = new Array<{
    // 858 obf: bootstrap.vw.h._us
    field_1999: number;
    // 858 obf: bootstrap.vw.h._uu
    field_2000: unknown[];
    // 858 obf: bootstrap.vw.h._dex
    field_2001: number;
    // 858 obf: bootstrap.vw.h._dez
    field_2002: number;
    // 858 obf: bootstrap.vw.h._dfb
    field_2003: unknown;
    // 858 obf: bootstrap.vw.h._dfc
    method_2412: unknown;
}>(5);
// 858 obf: bootstrap.vw.i
const field_4352 = new ArrayQueue(false);

// 858 obf: bootstrap.vw.h
const method_3778 = function initializeComponentPoolHInstance(
    this: {
        // 858 obf: bootstrap.vw.h._us
        field_1999: number;
        // 858 obf: bootstrap.vw.h._uu
        field_2000: unknown[];
        // 858 obf: bootstrap.vw.h._dex
        field_2001: number;
        // 858 obf: bootstrap.vw.h._dez
        field_2002: number;
        // 858 obf: bootstrap.vw.h._dfb
        field_2003: unknown;
        // 858 obf: bootstrap.vw.h._dfc
        method_2412: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_1999 = arg0;
    this.field_2000 = new Array<unknown>(arg0);
    this.field_2001 = 0;
    this.field_2002 = 0;
    this.field_2003 = arg1;
    this.method_2412 = arg2;
} as {
    // 858 obf: bootstrap.vw.h.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 858 obf: bootstrap.vw.h._us
        field_1999: number;
        // 858 obf: bootstrap.vw.h._uu
        field_2000: unknown[];
        // 858 obf: bootstrap.vw.h._dex
        field_2001: number;
        // 858 obf: bootstrap.vw.h._dez
        field_2002: number;
        // 858 obf: bootstrap.vw.h._dfb
        field_2003: unknown;
        // 858 obf: bootstrap.vw.h._dfc
        method_2412: unknown;
    };

    // 858 obf: bootstrap.vw.h.<init>
    (
        this: {
            // 858 obf: bootstrap.vw.h._us
            field_1999: number;
            // 858 obf: bootstrap.vw.h._uu
            field_2000: unknown[];
            // 858 obf: bootstrap.vw.h._dex
            field_2001: number;
            // 858 obf: bootstrap.vw.h._dez
            field_2002: number;
            // 858 obf: bootstrap.vw.h._dfb
            field_2003: unknown;
            // 858 obf: bootstrap.vw.h._dfc
            method_2412: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 858 mapped synthetic member
    prototype: object;
};

// 858 obf: bootstrap.vw.c
const method_3779 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_4351 === undefined) {
        throw new Error('935 ');
    }
    if (field_4351[arg5] === undefined) {
        throw new Error('936 ' + arg5);
    }
    const var1 = field_4351[arg5];
    if (var1.field_2000[var1.field_2001] === undefined) {
        method_3780(arg5);
        return method_3779(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_2000[var1.field_2001];
    (var2 as { method_1554: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1554(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_2000[var1.field_2001++] = undefined;
    var1.field_2001 = var1.field_2001 % var1.field_2000.length;
    return var2;
};

// 858 obf: bootstrap.vw.m
const method_3780 = (arg0: number): void => {
    if (field_4351 === undefined) {
        throw new Error('937 ');
    }
    if (field_4351[arg0] === undefined) {
        throw new Error('938 ' + arg0);
    }
    const var1 = field_4351[arg0];
    const var2 = new Array<unknown>(var1.field_1999);
    var1.field_2000 = var2.concat(var1.field_2000);
    for (let var3 = 0; var3 < var1.field_1999; var3++) {
        var1.field_2000[var3] = new (
            var1.field_2003 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_2412 !== undefined) {
            (var1.method_2412 as ((arg0: unknown) => void) & typeof var1.method_2412)(var1.field_2000[var3]);
        }
    }
    var1.field_2001 = 0;
    var1.field_2002 = var1.field_1999;
    if (field_4344) {
        (console as typeof console & { method_2413: (arg0: string) => void }).method_2413(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_2000.length
        );
    }
};

// 858 obf: bootstrap.vw.k
// 858 obf: bootstrap.vw
export class ComponentPool {
    private constructor() {}

    // 858 obf: bootstrap.vw._dev
    static method_2411(): number {
        return field_4352.getLength();
    }

    // 858 obf: bootstrap.vw._bf
    static method_7(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_4351[ComponentType.LINE] = new method_3778(field_4345, arg0(ComponentType.LINE, 0), arg1(ComponentType.LINE, 0));
        field_4351[ComponentType.MODEL] = new method_3778(field_4346, arg0(ComponentType.MODEL, 0), arg1(ComponentType.MODEL, 0));
        field_4351[ComponentType.RECTANGLE] = new method_3778(
            field_4347,
            arg0(ComponentType.RECTANGLE, 0),
            arg1(ComponentType.RECTANGLE, 0)
        );
        field_4351[ComponentType.SPRITE] = new method_3778(field_4348, arg0(ComponentType.SPRITE, 0), arg1(ComponentType.SPRITE, 0));
        field_4351[ComponentType.TEXT] = new method_3778(field_4349, arg0(ComponentType.TEXT, 0), arg1(ComponentType.TEXT, 0));

        for (let var1 = 0; var1 < field_4351.length; var1++) {
            if (field_4351[var1] === undefined) {
                continue;
            }
            const var2: {
                // 858 obf: bootstrap.vw.h._us
                field_1999: number;
                // 858 obf: bootstrap.vw.h._uu
                field_2000: unknown[];
                // 858 obf: bootstrap.vw.h._dex
                field_2001: number;
                // 858 obf: bootstrap.vw.h._dez
                field_2002: number;
                // 858 obf: bootstrap.vw.h._dfb
                field_2003: unknown;
                // 858 obf: bootstrap.vw.h._dfc
                method_2412: unknown;
            } = field_4351[var1];
            for (let var3 = 0; var3 < var2.field_1999; var3++) {
                var2.field_2000[var3] = new (
                    var2.field_2003 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_2412 !== undefined) {
                    (var2.method_2412 as ((arg0: unknown) => void) & typeof var2.method_2412)(var2.field_2000[var3]);
                }
            }
        }
    }

    // 858 obf: bootstrap.vw._dfe
    static readonly method_1606: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_3779;

    // 858 obf: bootstrap.vw._dff
    static method_1765(arg0: unknown): void {
        field_4352.method_975(arg0);
    }

    // 858 obf: bootstrap.vw._pk
    static service(): void {
        while (true) {
            const var1 = field_4352.method_976();
            if (var1 === undefined) {
                break;
            }
            if (field_4351 === undefined) {
                throw new Error('939 ');
            }
            const var2 = (var1 as typeof var1 & { method_33: () => unknown }).method_33();
            if (field_4351[var2 as number] === undefined) {
                throw new Error('940 ' + var2);
            }
            const var3 = field_4351[var2 as number];
            if (var3.field_2000[var3.field_2002] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_1556: () => void }).method_1556();
            var3.field_2000[var3.field_2002++] = var1;
            var3.field_2002 = var3.field_2002 % var3.field_2000.length;
        }
    }
}
