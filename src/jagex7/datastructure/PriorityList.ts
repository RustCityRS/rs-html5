// 822 obf: bootstrap.brv
export interface PriorityList {
    // 822 obf: bootstrap.brv.add
    add: (arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: unknown) => boolean;

    // 822 obf: bootstrap.brv._bkr
    method_33: () => void;

    // 822 obf: bootstrap.brv._bln
    method_481: () => number;

    // 822 obf: bootstrap.brv._blp
    method_1403: () => boolean;

    // 822 obf: bootstrap.brv._blr
    method_1404: (arg0: unknown) => boolean | undefined;

    // 822 obf: bootstrap.brv._bls
    method_474: () => unknown;

    // 822 obf: bootstrap.brv._blt
    method_475: () => Record<number, unknown[][]> | null;

    // 822 obf: bootstrap.brv._blv
    method_482: () => unknown;
}

// 822 obf: bootstrap.brv
export const PriorityList = (arg0?: {
    // 822 obf: bootstrap._blk
    field_1356: number;
    // 822 obf: bootstrap._bll
    field_1357: number;
}) => {
    let method_7797: () => unknown;
    let method_7798: () => Record<number, unknown[][]> | null;
    let method_7799: () => unknown;
    let method_7800: (arg0: ((() => void) | null)[]) => void;

    let var6 = 1;
    if (arg0 !== undefined && arg0.field_1356 !== undefined) {
        var6 = arg0.field_1356;
    }
    let var7 = 'next';
    let var8 = 'prev';
    let var9 = 'unlink';
    if (var6 !== 1) {
        var7 = var7 + var6;
        var8 = var8 + var6;
        var9 = var9 + var6;
    }
    const var10: Record<number, unknown[][]> = {};
    (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var8] = var10;
    (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var7] = var10;
    let var11 = var10;
    let var12 = 0;
    let var13 = -1;
    if (arg0 !== undefined && arg0.field_1357 !== undefined) {
        var13 = arg0.field_1357;
    }

    const method_7796 = (
        arg0: (((unknown[] | null)[] | null)[] | null)[],
        arg1: (((unknown[] | null)[] | null)[] | null)[] | null,
        arg2: unknown
    ): void => {
        (arg1 as typeof arg1 & Record<string, Record<string, (((unknown[] | null)[] | null)[] | null)[]>>)[var8][var7] = arg0;
        (arg0 as typeof arg0 & Record<string, unknown>)[var8] = (arg1 as typeof arg1 & Record<string, unknown>)[var8];
        (arg1 as typeof arg1 & Record<string, (((unknown[] | null)[] | null)[] | null)[]>)[var8] = arg0;
        (arg0 as typeof arg0 & Record<string, (((unknown[] | null)[] | null)[] | null)[] | null>)[var7] = arg1;
        (arg0 as typeof arg0 & { priority: unknown }).priority = arg2;
        (method_7800 as ((arg0_2: typeof arg0) => void) & typeof method_7800)(arg0);
        var12++;
    };

    method_7797 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var7] === var10) {
            return null;
        } else {
            var11 = (var10 as typeof var10 & Record<string, Record<string, Record<number, unknown[][]>>>)[var7][var7];
            return (var10 as typeof var10 & Record<string, unknown>)[var7];
        }
    };

    method_7798 = () => {
        if (var11 === var10) {
            return null;
        } else {
            const var1 = var11;
            var11 = (var11 as typeof var11 & Record<string, Record<number, unknown[][]>>)[var7];
            return var1;
        }
    };

    method_7799 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var8] === var10) {
            return null;
        } else {
            return (var10 as typeof var10 & Record<string, unknown>)[var8];
        }
    };

    const var5: PriorityList = {
        // 822 obf: bootstrap.brv.add
        add(arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: unknown) {
            const var1_2 = var10;
            for (let var2_2 = method_7797(); var2_2 !== null; var2_2 = method_7798()) {
                if ((arg1 as number) > (var2_2 as typeof var2_2 & { priority: number }).priority) {
                    (method_7796 as ((arg0_2: typeof arg0, arg1_2: typeof var2_2, arg2: typeof arg1) => void) & typeof method_7796)(
                        arg0,
                        var2_2,
                        arg1
                    );
                    if (var13 !== -1 && var12 > var13) {
                        const var3_2 = method_7799();
                        if ((var3_2 as { method_1405: unknown }).method_1405 !== undefined) {
                            (var3_2 as { method_1405: () => void }).method_1405();
                        }
                        (var3_2 as Record<string, () => void>)[var9]();
                    }
                    return true;
                }
            }
            if (var13 === -1 || var12 < var13) {
                (method_7796 as ((arg0_2: typeof arg0, arg1_2: typeof var10, arg2: typeof arg1) => void) & typeof method_7796)(
                    arg0,
                    var10,
                    arg1
                );
                return true;
            } else {
                return false;
            }
        },

        // 822 obf: bootstrap.brv._bkr
        method_33(): void {
            for (let var1_2 = method_7797(); var1_2 !== null; var1_2 = method_7798()) {
                (var1_2 as typeof var1_2 & Record<string, () => void>)[var9]();
            }
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var7] = var10;
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var8] = var10;
            var12 = 0;
        },

        // 822 obf: bootstrap.brv._bln
        method_481(): number {
            return var12;
        },

        // 822 obf: bootstrap.brv._blp
        method_1403(): boolean {
            return var12 === var13;
        },

        // 822 obf: bootstrap.brv._blr
        method_1404(arg0: unknown) {
            if (var12 === var13) {
                const var1 = method_7799();
                if (var1 !== null) {
                    return (arg0 as number) > (var1 as typeof var1 & { priority: number }).priority;
                }
            } else {
                return true;
            }
        },
        method_474: method_7797,
        method_475: method_7798,
        method_482: method_7799
    };

    method_7800 = (arg0: ((() => void) | null)[]): void => {
        if ((arg0 as typeof arg0 & Record<string, unknown>)[var9] !== undefined) {
            throw new Error('769 ');
        }
        (arg0 as typeof arg0 & Record<string, () => void>)[var9] = method_7801;
    };

    const method_7801 = function method_4576(this: Record<string, Record<string, unknown>> & Record<string, unknown>): void {
        this[var8][var7] = this[var7];
        this[var7][var8] = this[var8];
        (this[var8] as Record<string, unknown> | undefined) = undefined;
        (this[var7] as Record<string, unknown> | undefined) = undefined;
        var12--;
        (this[var9] as Record<string, unknown> | undefined) = undefined;
    };
    return var5;
};
