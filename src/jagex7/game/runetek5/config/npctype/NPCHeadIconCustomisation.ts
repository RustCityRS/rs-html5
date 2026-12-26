// 858 obf: bootstrap.hr
export interface NPCHeadIconCustomisation {
    // 858 obf: bootstrap.hr._csh
    getSpriteId: () => (number | null)[] | undefined;

    // 858 obf: bootstrap.hr._qia
    getIndex: () => (number | null)[] | undefined;

    // 858 obf: bootstrap.hr._qib
    method_2134: () => boolean;

    // 858 obf: bootstrap.hr._mso
    method_2110: (arg0: number, arg1: number, arg2: number) => void;

    // 858 obf: bootstrap.hr._qid
    method_2135: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 858 obf: bootstrap.hr._qif
    method_2136: (arg0: { getHeadIconIDs: () => unknown; getHeadIconSubIDs: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 858 obf: bootstrap.hr.b
const field_4226 = 8;

// 858 obf: bootstrap.hr.a
// 858 obf: bootstrap.hr
export const NPCHeadIconCustomisation = (arg0: {
    // 858 obf: bootstrap._oid
    field_1836?: unknown;
    // 858 obf: bootstrap._oif
    field_1837?: unknown;
    // 858 obf: bootstrap._ial
    field_1664: { getHeadIconIDs: () => unknown; getHeadIconSubIDs: () => { concat: (arg0: unknown[]) => unknown } };
    // 858 obf: bootstrap._oib
    field_1838: boolean;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 858 obf: bootstrap.hr._csh
        getSpriteId() {
            return var1;
        },

        // 858 obf: bootstrap.hr._qia
        getIndex() {
            return var2;
        },

        // 858 obf: bootstrap.hr._qib
        method_2134(): boolean {
            return var3;
        },

        // 858 obf: bootstrap.hr._mso
        method_2110(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 858 obf: bootstrap.hr._qid
        method_2135(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_6635(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 858 obf: bootstrap.hr._qif
        method_2136(arg0: { getHeadIconIDs: () => unknown; getHeadIconSubIDs: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.getHeadIconIDs() != undefined) {
                method_6635(
                    (arg0.getHeadIconIDs() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.getHeadIconSubIDs().slice(0) as (number | null)[]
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
    const method_6635 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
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
    if (arg0.field_1836 !== undefined && arg0.field_1837 !== undefined) {
        var1 = arg0.field_1836 as (number | null)[] | undefined;
        var2 = arg0.field_1837 as (number | null)[] | undefined;
    } else if (arg0.field_1664 !== undefined) {
        let var6 = 0;
        if (arg0.field_1664.getHeadIconIDs() === undefined) {
            var1 = new Array<number | null>(field_4226);
            var2 = new Array<number | null>(field_4226);
        } else {
            var6 = (arg0.field_1664.getHeadIconIDs() as { length: number }).length;
            var1 = (arg0.field_1664.getHeadIconIDs() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_4226 - var6)
            );
            var2 = arg0.field_1664.getHeadIconSubIDs().concat(new Array<unknown>(field_4226 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_4226; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_1838) {
        var1 = new Array<number | null>(field_4226);
        var2 = new Array<number | null>(field_4226);
        for (let var8 = 0; var8 < var1.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('1581 ');
    }

    return var4;
};
