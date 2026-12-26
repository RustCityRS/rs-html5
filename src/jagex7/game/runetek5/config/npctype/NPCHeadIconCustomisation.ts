// 831 obf: bootstrap.un
export interface NPCHeadIconCustomisation {
    // 831 obf: bootstrap.un._cso
    getSpriteId: () => (number | null)[] | undefined;

    // 831 obf: bootstrap.un._qhg
    method_669: () => (number | null)[] | undefined;

    // 831 obf: bootstrap.un._qhh
    method_3561: () => boolean;

    // 831 obf: bootstrap.un._mtw
    method_3562: (arg0: number, arg1: number, arg2: number) => void;

    // 831 obf: bootstrap.un._qhi
    method_3563: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 831 obf: bootstrap.un._qhj
    method_3564: (arg0: { method_2634: () => unknown; method_2635: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 831 obf: bootstrap.un.b
const field_6386 = 8;

// 831 obf: bootstrap.un.a
// 831 obf: bootstrap.un
export const NPCHeadIconCustomisation = (arg0: {
    // 831 obf: bootstrap._oiw
    field_3895?: unknown;
    // 831 obf: bootstrap._oix
    field_2833?: unknown;
    // 831 obf: bootstrap._ich
    field_2293: { method_2634: () => unknown; method_2635: () => { concat: (arg0: unknown[]) => unknown } };
    // 831 obf: bootstrap._oit
    field_3896: boolean;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 831 obf: bootstrap.un._cso
        getSpriteId() {
            return var1;
        },

        // 831 obf: bootstrap.un._qhg
        method_669() {
            return var2;
        },

        // 831 obf: bootstrap.un._qhh
        method_3561(): boolean {
            return var3;
        },

        // 831 obf: bootstrap.un._mtw
        method_3562(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 831 obf: bootstrap.un._qhi
        method_3563(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_7971(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 831 obf: bootstrap.un._qhj
        method_3564(arg0: { method_2634: () => unknown; method_2635: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.method_2634() != undefined) {
                method_7971(
                    (arg0.method_2634() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.method_2635().slice(0) as (number | null)[]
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
    const method_7971 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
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
    if (arg0.field_3895 !== undefined && arg0.field_2833 !== undefined) {
        var1 = arg0.field_3895 as (number | null)[] | undefined;
        var2 = arg0.field_2833 as (number | null)[] | undefined;
    } else if (arg0.field_2293 !== undefined) {
        let var6 = 0;
        if (arg0.field_2293.method_2634() === undefined) {
            var1 = new Array<number | null>(field_6386);
            var2 = new Array<number | null>(field_6386);
        } else {
            var6 = (arg0.field_2293.method_2634() as { length: number }).length;
            var1 = (arg0.field_2293.method_2634() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_6386 - var6)
            );
            var2 = arg0.field_2293.method_2635().concat(new Array<unknown>(field_6386 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_6386; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_3896) {
        var1 = new Array<number | null>(field_6386);
        var2 = new Array<number | null>(field_6386);
        for (let var8 = 0; var8 < var1.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('712 ');
    }

    return var4;
};
