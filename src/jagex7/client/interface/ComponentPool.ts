import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 854 obf: bootstrap.bic.h

// 854 obf: bootstrap.bic.h

// Candidate method: _bg = init

// 854 obf: bootstrap.bic.a
const field_6169 = false;
// 854 obf: bootstrap.bic.e
const field_6170 = 10;
// 854 obf: bootstrap.bic.q
const field_6171 = 5;
// 854 obf: bootstrap.bic.c
const field_6172 = 100;
// 854 obf: bootstrap.bic.j
const field_6173 = 500;
// 854 obf: bootstrap.bic.g
const field_6174 = 300;

// 854 obf: bootstrap.bic.o
const field_6175 = 0;
// 854 obf: bootstrap.bic.n
const field_6176 = new Array<{
    // 854 obf: bootstrap.bic.h._un
    field_3434: number;
    // 854 obf: bootstrap.bic.h._ur
    field_3435: unknown[];
    // 854 obf: bootstrap.bic.h._der
    field_3436: number;
    // 854 obf: bootstrap.bic.h._deu
    field_3437: number;
    // 854 obf: bootstrap.bic.h._dew
    field_3438: unknown;
    // 854 obf: bootstrap.bic.h._dey
    method_3011: unknown;
}>(5);
// 854 obf: bootstrap.bic.i
const field_6177 = new ArrayQueue(false);

// 854 obf: bootstrap.bic.h
const method_4858 = function initializeComponentPoolHInstance(
    this: {
        // 854 obf: bootstrap.bic.h._un
        field_3434: number;
        // 854 obf: bootstrap.bic.h._ur
        field_3435: unknown[];
        // 854 obf: bootstrap.bic.h._der
        field_3436: number;
        // 854 obf: bootstrap.bic.h._deu
        field_3437: number;
        // 854 obf: bootstrap.bic.h._dew
        field_3438: unknown;
        // 854 obf: bootstrap.bic.h._dey
        method_3011: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3434 = arg0;
    this.field_3435 = new Array<unknown>(arg0);
    this.field_3436 = 0;
    this.field_3437 = 0;
    this.field_3438 = arg1;
    this.method_3011 = arg2;
} as {
    // 854 obf: bootstrap.bic.h.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 854 obf: bootstrap.bic.h._un
        field_3434: number;
        // 854 obf: bootstrap.bic.h._ur
        field_3435: unknown[];
        // 854 obf: bootstrap.bic.h._der
        field_3436: number;
        // 854 obf: bootstrap.bic.h._deu
        field_3437: number;
        // 854 obf: bootstrap.bic.h._dew
        field_3438: unknown;
        // 854 obf: bootstrap.bic.h._dey
        method_3011: unknown;
    };

    // 854 obf: bootstrap.bic.h.<init>
    (
        this: {
            // 854 obf: bootstrap.bic.h._un
            field_3434: number;
            // 854 obf: bootstrap.bic.h._ur
            field_3435: unknown[];
            // 854 obf: bootstrap.bic.h._der
            field_3436: number;
            // 854 obf: bootstrap.bic.h._deu
            field_3437: number;
            // 854 obf: bootstrap.bic.h._dew
            field_3438: unknown;
            // 854 obf: bootstrap.bic.h._dey
            method_3011: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 854 mapped synthetic member
    prototype: object;
};

// 854 obf: bootstrap.bic.d
const method_4859 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6176 === undefined) {
        throw new Error('1071 ');
    }
    if (field_6176[arg5] === undefined) {
        throw new Error('1072 ' + arg5);
    }
    const var1 = field_6176[arg5];
    if (var1.field_3435[var1.field_3436] === undefined) {
        method_4860(arg5);
        return method_4859(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3435[var1.field_3436];
    (var2 as { method_3012: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_3012(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3435[var1.field_3436++] = undefined;
    var1.field_3436 = var1.field_3436 % var1.field_3435.length;
    return var2;
};

// 854 obf: bootstrap.bic.m
const method_4860 = (arg0: number): void => {
    if (field_6176 === undefined) {
        throw new Error('1073 ');
    }
    if (field_6176[arg0] === undefined) {
        throw new Error('1074 ' + arg0);
    }
    const var1 = field_6176[arg0];
    const var2 = new Array<unknown>(var1.field_3434);
    var1.field_3435 = var2.concat(var1.field_3435);
    for (let var3 = 0; var3 < var1.field_3434; var3++) {
        var1.field_3435[var3] = new (
            var1.field_3438 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3011 !== undefined) {
            (var1.method_3011 as ((arg0: unknown) => void) & typeof var1.method_3011)(var1.field_3435[var3]);
        }
    }
    var1.field_3436 = 0;
    var1.field_3437 = var1.field_3434;
    if (field_6169) {
        (console as typeof console & { method_3013: (arg0: string) => void }).method_3013(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3435.length
        );
    }
};

// 854 obf: bootstrap.bic.k
// 854 obf: bootstrap.bic
export class ComponentPool {
    private constructor() {}

    // 854 obf: bootstrap.bic._dep
    static method_3010(): number {
        return field_6177.method_68();
    }

    // 854 obf: bootstrap.bic._bg
    static method_1(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6176[ComponentType.field_387] = new method_4858(
            field_6170,
            arg0(ComponentType.field_387, 0),
            arg1(ComponentType.field_387, 0)
        );
        field_6176[ComponentType.field_1895] = new method_4858(
            field_6171,
            arg0(ComponentType.field_1895, 0),
            arg1(ComponentType.field_1895, 0)
        );
        field_6176[ComponentType.field_3218] = new method_4858(
            field_6172,
            arg0(ComponentType.field_3218, 0),
            arg1(ComponentType.field_3218, 0)
        );
        field_6176[ComponentType.field_3220] = new method_4858(
            field_6173,
            arg0(ComponentType.field_3220, 0),
            arg1(ComponentType.field_3220, 0)
        );
        field_6176[ComponentType.field_3219] = new method_4858(
            field_6174,
            arg0(ComponentType.field_3219, 0),
            arg1(ComponentType.field_3219, 0)
        );

        for (let var1 = 0; var1 < field_6176.length; var1++) {
            if (field_6176[var1] === undefined) {
                continue;
            }
            const var2: {
                // 854 obf: bootstrap.bic.h._un
                field_3434: number;
                // 854 obf: bootstrap.bic.h._ur
                field_3435: unknown[];
                // 854 obf: bootstrap.bic.h._der
                field_3436: number;
                // 854 obf: bootstrap.bic.h._deu
                field_3437: number;
                // 854 obf: bootstrap.bic.h._dew
                field_3438: unknown;
                // 854 obf: bootstrap.bic.h._dey
                method_3011: unknown;
            } = field_6176[var1];
            for (let var3 = 0; var3 < var2.field_3434; var3++) {
                var2.field_3435[var3] = new (
                    var2.field_3438 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3011 !== undefined) {
                    (var2.method_3011 as ((arg0: unknown) => void) & typeof var2.method_3011)(var2.field_3435[var3]);
                }
            }
        }
    }

    // 854 obf: bootstrap.bic._dfa
    static readonly method_2520: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4859;

    // 854 obf: bootstrap.bic._dfc
    static method_2716(arg0: unknown): void {
        field_6177.method_1069(arg0);
    }

    // 854 obf: bootstrap.bic._pu
    static service(): void {
        while (true) {
            const var1 = field_6177.method_1070();
            if (var1 === undefined) {
                break;
            }
            if (field_6176 === undefined) {
                throw new Error('1075 ');
            }
            const var2 = (var1 as typeof var1 & { method_353: () => unknown }).method_353();
            if (field_6176[var2 as number] === undefined) {
                throw new Error('1076 ' + var2);
            }
            const var3 = field_6176[var2 as number];
            if (var3.field_3435[var3.field_3437] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_3014: () => void }).method_3014();
            var3.field_3435[var3.field_3437++] = var1;
            var3.field_3437 = var3.field_3437 % var3.field_3435.length;
        }
    }
}
