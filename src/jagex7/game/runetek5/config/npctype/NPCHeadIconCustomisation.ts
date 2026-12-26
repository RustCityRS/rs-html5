// 789 obf: bootstrap.pz
export interface NPCHeadIconCustomisation {
    // 789 obf: bootstrap.pz._prp
    method_3941: () => (number | null)[] | undefined;

    // 789 obf: bootstrap.pz._prr
    method_131: () => (number | null)[] | undefined;

    // 789 obf: bootstrap.pz._prs
    method_3942: () => boolean;

    // 789 obf: bootstrap.pz._mig
    method_2840: (arg0: number, arg1: number, arg2: number) => void;

    // 789 obf: bootstrap.pz._prt
    method_3943: (arg0: (number | null)[], arg1: (number | null)[]) => void;

    // 789 obf: bootstrap.pz._pru
    method_3944: (arg0: { method_3643: () => unknown; method_3644: () => { slice: (arg0: unknown) => unknown } }) => void;
}

// 789 obf: bootstrap.pz.b
const field_6757 = 8;

// 789 obf: bootstrap.pz.a
// 789 obf: bootstrap.pz
export const NPCHeadIconCustomisation = (arg0: {
    // 789 obf: bootstrap._nve
    field_4183?: unknown;
    // 789 obf: bootstrap._nvf
    field_1899?: unknown;
    // 789 obf: bootstrap._hsk
    field_1745: { method_3643: () => unknown; method_3644: () => { concat: (arg0: unknown[]) => unknown } };
    // 789 obf: bootstrap._nvc
    field_4184: boolean;
    // 789 obf: bootstrap.length
    length: number;
}) => {
    let var1: (number | null)[] | undefined = undefined;

    let var2: (number | null)[] | undefined = undefined;

    let var3 = false;

    const var4: NPCHeadIconCustomisation = {
        // 789 obf: bootstrap.pz._prp
        method_3941() {
            return var1;
        },

        // 789 obf: bootstrap.pz._prr
        method_131() {
            return var2;
        },

        // 789 obf: bootstrap.pz._prs
        method_3942(): boolean {
            return var3;
        },

        // 789 obf: bootstrap.pz._mig
        method_2840(arg0: number, arg1: number, arg2: number): void {
            var1![arg0] = arg1;
            var2![arg0] = arg2;
        },

        // 789 obf: bootstrap.pz._prt
        method_3943(arg0: (number | null)[], arg1: (number | null)[]): void {
            if (var3) {
                method_7875(arg0, arg1);
            } else {
                var1 = arg0;
                var2 = arg1;
            }
        },

        // 789 obf: bootstrap.pz._pru
        method_3944(arg0: { method_3643: () => unknown; method_3644: () => { slice: (arg0: number) => unknown } }): void {
            if (arg0.method_3643() != undefined) {
                method_7875(
                    (arg0.method_3643() as { slice: (arg0: number) => (number | null)[] }).slice(0),
                    arg0.method_3644().slice(0) as (number | null)[]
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
    const method_7875 = (arg0: (number | null)[], arg1: (number | null)[]): void => {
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
    if (arg0.field_4183 !== undefined && arg0.field_1899 !== undefined) {
        var1 = arg0.field_4183 as (number | null)[] | undefined;
        var2 = arg0.field_1899 as (number | null)[] | undefined;
    } else if (arg0.field_1745 !== undefined) {
        let var6 = 0;
        if (arg0.field_1745.method_3643() === undefined) {
            var1 = new Array<number | null>(field_6757);
            var2 = new Array<number | null>(field_6757);
        } else {
            var6 = (arg0.field_1745.method_3643() as { length: number }).length;
            var1 = (arg0.field_1745.method_3643() as { concat: (arg0: unknown[]) => (number | null)[] | undefined }).concat(
                new Array<unknown>(field_6757 - var6)
            );
            var2 = arg0.field_1745.method_3644().concat(new Array<unknown>(field_6757 - var6)) as (number | null)[] | undefined;
        }
        for (let var7 = var6; var7 < field_6757; var7++) {
            var1![var7] = -1;
            var2![var7] = -1;
        }
    } else if (arg0.field_4184) {
        var1 = new Array<number | null>(field_6757);
        var2 = new Array<number | null>(field_6757);
        for (let var8 = 0; var8 < arg0.length; var8++) {
            var1[var8] = null;
            var2[var8] = null;
        }
        var3 = true;
    } else {
        throw new Error('1139 ');
    }

    return var4;
};
