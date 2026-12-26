// 855 obf: bootstrap.cbu
export interface NPCHeadIconCustomisation {
    // 855 obf: bootstrap.cbu._crh
    getSpriteId: () => (number | null)[] | undefined;

    // 855 obf: bootstrap.cbu._qjd
    method_155: () => (number | null)[] | undefined;

    // 855 obf: bootstrap.cbu._qje
    method_3395: () => boolean;

    // 855 obf: bootstrap.cbu._msk
    method_3396: (arg0: number, arg1: number, arg2: number) => void;

    // 855 obf: bootstrap.cbu._qjf
    method_3397: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 855 obf: bootstrap.cbu._qjg
    method_3398: (arg0: { method_3377: () => unknown; method_3378: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 855 obf: bootstrap.cbu.b
const field_6137 = 8;

// 855 obf: bootstrap.cbu.a
// 855 obf: bootstrap.cbu
export const NPCHeadIconCustomisation = (arg0: {
    // 855 obf: bootstrap._oje
    field_3503?: unknown;
    // 855 obf: bootstrap._ojf
    field_3504?: unknown;
    // 855 obf: bootstrap._ian
    field_3289: { method_3377: () => unknown; method_3378: () => { concat: (arg0: unknown[]) => unknown } };
    // 855 obf: bootstrap._ojb
    field_3505: boolean;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 855 obf: bootstrap.cbu._crh
        getSpriteId() {
            return var1;
        },

        // 855 obf: bootstrap.cbu._qjd
        method_155() {
            return var2;
        },

        // 855 obf: bootstrap.cbu._qje
        method_3395(): boolean {
            return var3;
        },

        // 855 obf: bootstrap.cbu._msk
        method_3396(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 855 obf: bootstrap.cbu._qjf
        method_3397(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_7908(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 855 obf: bootstrap.cbu._qjg
        method_3398(arg0: { method_3377: () => unknown; method_3378: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.method_3377() != undefined) {
                method_7908(
                    (arg0.method_3377() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.method_3378().slice(0) as (number | null)[]
                );
            } else if (var3) {
                for (let var1_2 = 0; var1_2 < var1!.length; var1_2++) {
                    if (var1![var1_2] === null) {
                        var1![var1_2] = -1;
                        var2![var1_2] = -1;
                    }
                }
                var3 = false;
            }
        }
    };
    const method_7908 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
        const var1_2 = Math.min(var1!.length, arg0.length);
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            if (var1![var2_2] !== null) {
                arg0[var2_2] = var1![var2_2];
                arg1[var2_2] = var2![var2_2];
            }
        }
        var1 = arg0;
        var2 = arg1;
        var3 = false;
    };
    if (arg0.field_3503 !== undefined && arg0.field_3504 !== undefined) {
        var1 = arg0.field_3503 as (number | null)[] | undefined;
        var2 = arg0.field_3504 as (number | null)[] | undefined;
    } else if (arg0.field_3289 !== undefined) {
        let var6 = 0;
        if (arg0.field_3289.method_3377() === undefined) {
            var1 = new Array<number | null>(field_6137);
            var2 = new Array<number | null>(field_6137);
        } else {
            var6 = (arg0.field_3289.method_3377() as { length: number }).length;
            var1 = (arg0.field_3289.method_3377() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_6137 - var6)
            );
            var2 = arg0.field_3289.method_3378().concat(new Array<unknown>(field_6137 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_6137; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_3505) {
        var1 = new Array<number | null>(field_6137);
        var2 = new Array<number | null>(field_6137);
        for (let var8 = 0; var8 < var1.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('1508 ');
    }

    return var4;
};
