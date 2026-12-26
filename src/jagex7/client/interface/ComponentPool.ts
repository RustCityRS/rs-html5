import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

// 783 obf: bootstrap.tv.f

// 783 obf: bootstrap.tv.f

// Candidate method: _bg = init

// 783 obf: bootstrap.tv.a
const field_6050 = false;
// 783 obf: bootstrap.tv.d
const field_6051 = 10;
// 783 obf: bootstrap.tv.o
const field_6052 = 5;
// 783 obf: bootstrap.tv.c
const field_6053 = 100;
// 783 obf: bootstrap.tv.h
const field_6054 = 500;
// 783 obf: bootstrap.tv.e
const field_6055 = 300;

// 783 obf: bootstrap.tv.b
const field_6056 = 0;
// 783 obf: bootstrap.tv.n
const field_6057 = new Array<{
    // 783 obf: bootstrap.tv.f._uf
    field_3705: number;
    // 783 obf: bootstrap.tv.f._ug
    field_3706: unknown[];
    // 783 obf: bootstrap.tv.f._der
    field_3707: number;
    // 783 obf: bootstrap.tv.f._des
    field_3708: number;
    // 783 obf: bootstrap.tv.f._dev
    field_3709: unknown;
    // 783 obf: bootstrap.tv.f._dew
    method_3511: unknown;
}>(5);
// 783 obf: bootstrap.tv.g
const field_6058 = new ArrayQueue(false);

// 783 obf: bootstrap.tv.f
const method_4846 = function initializeComponentPoolFInstance(
    this: {
        // 783 obf: bootstrap.tv.f._uf
        field_3705: number;
        // 783 obf: bootstrap.tv.f._ug
        field_3706: unknown[];
        // 783 obf: bootstrap.tv.f._der
        field_3707: number;
        // 783 obf: bootstrap.tv.f._des
        field_3708: number;
        // 783 obf: bootstrap.tv.f._dev
        field_3709: unknown;
        // 783 obf: bootstrap.tv.f._dew
        method_3511: unknown;
    },
    arg0: number,
    arg1: unknown,
    arg2: unknown
): void {
    this.field_3705 = arg0;
    this.field_3706 = new Array<unknown>(arg0);
    this.field_3707 = 0;
    this.field_3708 = 0;
    this.field_3709 = arg1;
    this.method_3511 = arg2;
} as {
    // 783 obf: bootstrap.tv.f.<init>
    new (
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): {
        // 783 obf: bootstrap.tv.f._uf
        field_3705: number;
        // 783 obf: bootstrap.tv.f._ug
        field_3706: unknown[];
        // 783 obf: bootstrap.tv.f._der
        field_3707: number;
        // 783 obf: bootstrap.tv.f._des
        field_3708: number;
        // 783 obf: bootstrap.tv.f._dev
        field_3709: unknown;
        // 783 obf: bootstrap.tv.f._dew
        method_3511: unknown;
    };

    // 783 obf: bootstrap.tv.f.<init>
    (
        this: {
            // 783 obf: bootstrap.tv.f._uf
            field_3705: number;
            // 783 obf: bootstrap.tv.f._ug
            field_3706: unknown[];
            // 783 obf: bootstrap.tv.f._der
            field_3707: number;
            // 783 obf: bootstrap.tv.f._des
            field_3708: number;
            // 783 obf: bootstrap.tv.f._dev
            field_3709: unknown;
            // 783 obf: bootstrap.tv.f._dew
            method_3511: unknown;
        },
        arg0: number,
        arg1: unknown,
        arg2: unknown
    ): void;
    // 783 mapped synthetic member
    prototype: object;
};

// 783 obf: bootstrap.tv.m
const method_4847 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => {
    if (field_6057 === undefined) {
        throw new Error('973 ');
    }
    if (field_6057[arg5] === undefined) {
        throw new Error('974 ' + arg5);
    }
    const var1 = field_6057[arg5];
    if (var1.field_3706[var1.field_3707] === undefined) {
        method_4848(arg5);
        return method_4847(arg0, arg1, arg2, arg3, arg4, arg5);
    }
    const var2 = var1.field_3706[var1.field_3707];
    (var2 as { method_2975: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_2975(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
    var1.field_3706[var1.field_3707++] = undefined;
    var1.field_3707 = var1.field_3707 % var1.field_3706.length;
    return var2;
};

// 783 obf: bootstrap.tv.j
const method_4848 = (arg0: number): void => {
    if (field_6057 === undefined) {
        throw new Error('975 ');
    }
    if (field_6057[arg0] === undefined) {
        throw new Error('976 ' + arg0);
    }
    const var1 = field_6057[arg0];
    const var2 = new Array<unknown>(var1.field_3705);
    var1.field_3706 = var2.concat(var1.field_3706);
    for (let var3 = 0; var3 < var1.field_3705; var3++) {
        var1.field_3706[var3] = new (
            var1.field_3709 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
        )(undefined, -1, -1, -1, -1, arg0);
        if (var1.method_3511 !== undefined) {
            (var1.method_3511 as ((arg0: unknown) => void) & typeof var1.method_3511)(var1.field_3706[var3]);
        }
    }
    var1.field_3707 = 0;
    var1.field_3708 = var1.field_3705;
    if (field_6050) {
        (console as typeof console & { method_3512: (arg0: string) => void }).method_3512(
            'Extended pool size of type ' + arg0 + ' to size ' + var1.field_3706.length
        );
    }
};

// 783 obf: bootstrap.tv.i
// 783 obf: bootstrap.tv
export class ComponentPool {
    private constructor() {}

    // 783 obf: bootstrap.tv._deq
    static method_3510(): number {
        return field_6058.method_429();
    }

    // 783 obf: bootstrap.tv._bg
    static method_1(arg0: (arg0: number, arg1: number) => unknown, arg1: (arg0: number, arg1: number) => unknown): void {
        field_6057[ComponentType.field_77] = new method_4846(field_6051, arg0(ComponentType.field_77, 0), arg1(ComponentType.field_77, 0));
        field_6057[ComponentType.field_76] = new method_4846(field_6052, arg0(ComponentType.field_76, 0), arg1(ComponentType.field_76, 0));
        field_6057[ComponentType.field_73] = new method_4846(field_6053, arg0(ComponentType.field_73, 0), arg1(ComponentType.field_73, 0));
        field_6057[ComponentType.field_75] = new method_4846(field_6054, arg0(ComponentType.field_75, 0), arg1(ComponentType.field_75, 0));
        field_6057[ComponentType.field_74] = new method_4846(field_6055, arg0(ComponentType.field_74, 0), arg1(ComponentType.field_74, 0));

        for (let var1 = 0; var1 < field_6057.length; var1++) {
            if (field_6057[var1] === undefined) {
                continue;
            }
            const var2: {
                // 783 obf: bootstrap.tv.f._uf
                field_3705: number;
                // 783 obf: bootstrap.tv.f._ug
                field_3706: unknown[];
                // 783 obf: bootstrap.tv.f._der
                field_3707: number;
                // 783 obf: bootstrap.tv.f._des
                field_3708: number;
                // 783 obf: bootstrap.tv.f._dev
                field_3709: unknown;
                // 783 obf: bootstrap.tv.f._dew
                method_3511: unknown;
            } = field_6057[var1];
            for (let var3 = 0; var3 < var2.field_3705; var3++) {
                var2.field_3706[var3] = new (
                    var2.field_3709 as new (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown
                )(undefined, -1, -1, -1, -1, var1);
                if (var2.method_3511 !== undefined) {
                    (var2.method_3511 as ((arg0: unknown) => void) & typeof var2.method_3511)(var2.field_3706[var3]);
                }
            }
        }
    }

    // 783 obf: bootstrap.tv._dey
    static readonly method_2523: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown =
        method_4847;

    // 783 obf: bootstrap.tv._dez
    static method_294(arg0: unknown): void {
        field_6058.method_2344(arg0);
    }

    // 783 obf: bootstrap.tv._pf
    static method_46(): void {
        while (true) {
            const var1 = field_6058.method_2345();
            if (var1 === undefined) {
                break;
            }
            if (field_6057 === undefined) {
                throw new Error('977 ');
            }
            const var2 = (var1 as typeof var1 & { method_199: () => unknown }).method_199();
            if (field_6057[var2 as number] === undefined) {
                throw new Error('978 ' + var2);
            }
            const var3 = field_6057[var2 as number];
            if (var3.field_3706[var3.field_3708] !== undefined) {
                continue;
            }
            (var1 as typeof var1 & { method_2977: () => void }).method_2977();
            var3.field_3706[var3.field_3708++] = var1;
            var3.field_3708 = var3.field_3708 % var3.field_3706.length;
        }
    }
}
