// 854 obf: bootstrap.cg
export interface NPCHeadIconCustomisation {
    // 854 obf: bootstrap.cg._cry
    getSpriteId: () => (number | null)[] | undefined;

    // 854 obf: bootstrap.cg._qix
    method_403: () => (number | null)[] | undefined;

    // 854 obf: bootstrap.cg._qiz
    method_3813: () => boolean;

    // 854 obf: bootstrap.cg._msi
    method_2232: (arg0: number, arg1: number, arg2: number) => void;

    // 854 obf: bootstrap.cg._qja
    method_3814: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 854 obf: bootstrap.cg._qjc
    method_3815: (arg0: { method_2036: () => unknown; method_2037: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 854 obf: bootstrap.cg.b
const field_6603 = 8;

// 854 obf: bootstrap.cg.a
// 854 obf: bootstrap.cg
export const NPCHeadIconCustomisation = (arg0: {
    // 854 obf: bootstrap._oif
    field_3944?: unknown;
    // 854 obf: bootstrap._oig
    field_3056?: unknown;
    // 854 obf: bootstrap._ial
    field_2009: { method_2036: () => unknown; method_2037: () => { concat: (arg0: unknown[]) => unknown } };
    // 854 obf: bootstrap._oic
    field_3945: boolean;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 854 obf: bootstrap.cg._cry
        getSpriteId() {
            return var1;
        },

        // 854 obf: bootstrap.cg._qix
        method_403() {
            return var2;
        },

        // 854 obf: bootstrap.cg._qiz
        method_3813(): boolean {
            return var3;
        },

        // 854 obf: bootstrap.cg._msi
        method_2232(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 854 obf: bootstrap.cg._qja
        method_3814(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_8016(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 854 obf: bootstrap.cg._qjc
        method_3815(arg0: { method_2036: () => unknown; method_2037: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.method_2036() != undefined) {
                method_8016(
                    (arg0.method_2036() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.method_2037().slice(0) as (number | null)[]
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
    const method_8016 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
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
    if (arg0.field_3944 !== undefined && arg0.field_3056 !== undefined) {
        var1 = arg0.field_3944 as (number | null)[] | undefined;
        var2 = arg0.field_3056 as (number | null)[] | undefined;
    } else if (arg0.field_2009 !== undefined) {
        let var6 = 0;
        if (arg0.field_2009.method_2036() === undefined) {
            var1 = new Array<number | null>(field_6603);
            var2 = new Array<number | null>(field_6603);
        } else {
            var6 = (arg0.field_2009.method_2036() as { length: number }).length;
            var1 = (arg0.field_2009.method_2036() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_6603 - var6)
            );
            var2 = arg0.field_2009.method_2037().concat(new Array<unknown>(field_6603 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_6603; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_3945) {
        var1 = new Array<number | null>(field_6603);
        var2 = new Array<number | null>(field_6603);
        for (let var8 = 0; var8 < var1.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('1717 ');
    }

    return var4;
};
