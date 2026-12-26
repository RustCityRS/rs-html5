// 822 obf: bootstrap.fu
export interface NPCHeadIconCustomisation {
    // 822 obf: bootstrap.fu._crs
    getSpriteId: () => (number | null)[] | undefined;

    // 822 obf: bootstrap.fu._pzr
    method_146: () => (number | null)[] | undefined;

    // 822 obf: bootstrap.fu._pzt
    method_3457: () => boolean;

    // 822 obf: bootstrap.fu._mnm
    method_3093: (arg0: number, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap.fu._pzu
    method_3458: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 822 obf: bootstrap.fu._pzw
    method_3459: (arg0: { method_2429: () => unknown; method_2430: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 822 obf: bootstrap.fu.b
const field_6313 = 8;

// 822 obf: bootstrap.fu.a
// 822 obf: bootstrap.fu
export const NPCHeadIconCustomisation = (arg0: {
    // 822 obf: bootstrap._odd
    field_3529?: unknown;
    // 822 obf: bootstrap._ode
    field_3530?: unknown;
    // 822 obf: bootstrap._hwv
    field_1691: { method_2429: () => unknown; method_2430: () => { concat: (arg0: unknown[]) => unknown } };
    // 822 obf: bootstrap._odb
    field_3531: boolean;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 822 obf: bootstrap.fu._crs
        getSpriteId() {
            return var1;
        },

        // 822 obf: bootstrap.fu._pzr
        method_146() {
            return var2;
        },

        // 822 obf: bootstrap.fu._pzt
        method_3457(): boolean {
            return var3;
        },

        // 822 obf: bootstrap.fu._mnm
        method_3093(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 822 obf: bootstrap.fu._pzu
        method_3458(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_7904(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 822 obf: bootstrap.fu._pzw
        method_3459(arg0: { method_2429: () => unknown; method_2430: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.method_2429() != undefined) {
                method_7904(
                    (arg0.method_2429() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.method_2430().slice(0) as (number | null)[]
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
    const method_7904 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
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
    if (arg0.field_3529 !== undefined && arg0.field_3530 !== undefined) {
        var1 = arg0.field_3529 as (number | null)[] | undefined;
        var2 = arg0.field_3530 as (number | null)[] | undefined;
    } else if (arg0.field_1691 !== undefined) {
        let var6 = 0;
        if (arg0.field_1691.method_2429() === undefined) {
            var1 = new Array<number | null>(field_6313);
            var2 = new Array<number | null>(field_6313);
        } else {
            var6 = (arg0.field_1691.method_2429() as { length: number }).length;
            var1 = (arg0.field_1691.method_2429() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_6313 - var6)
            );
            var2 = arg0.field_1691.method_2430().concat(new Array<unknown>(field_6313 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_6313; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_3531) {
        var1 = new Array<number | null>(field_6313);
        var2 = new Array<number | null>(field_6313);
        for (let var8 = 0; var8 < var1.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('1449 ');
    }

    return var4;
};
