// 780 obf: bootstrap.bgw
export interface PriorityList {
    // 780 obf: bootstrap.bgw.add
    add: (arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) => boolean;

    // 780 obf: bootstrap.bgw._bkr
    method_179: () => void;

    // 780 obf: bootstrap.bgw._blj
    method_515: () => number;

    // 780 obf: bootstrap.bgw._bll
    method_516: () => boolean;

    // 780 obf: bootstrap.bgw._blm
    method_517: (arg0: number) => boolean | undefined;

    // 780 obf: bootstrap.bgw._blo
    method_382: () => unknown;

    // 780 obf: bootstrap.bgw._blq
    method_383: () => Record<number, unknown[][]> | null;

    // 780 obf: bootstrap.bgw._bls
    method_518: () => unknown;
}

// 780 obf: bootstrap.bgw
export const PriorityList = (arg0?: {
    // 780 obf: bootstrap._blg
    field_732: number;
    // 780 obf: bootstrap._bli
    field_733: number;
}) => {
    let method_7356: () => unknown;
    let method_7357: () => Record<number, unknown[][]> | null;
    let method_7358: () => unknown;
    let method_7359: (arg0: ((() => void) | null)[]) => void;

    let var6 = 1;
    if (arg0 !== undefined && arg0.field_732 !== undefined) {
        var6 = arg0.field_732;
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
    if (arg0 !== undefined && arg0.field_733 !== undefined) {
        var13 = arg0.field_733;
    }

    const method_7355 = (
        arg0: (((unknown[] | null)[] | null)[] | null)[],
        arg1: (((unknown[] | null)[] | null)[] | null)[] | null,
        arg2: number
    ): void => {
        (arg1 as typeof arg1 & Record<string, Record<string, (((unknown[] | null)[] | null)[] | null)[]>>)[var8][var7] = arg0;
        (arg0 as typeof arg0 & Record<string, unknown>)[var8] = (arg1 as typeof arg1 & Record<string, unknown>)[var8];
        (arg1 as typeof arg1 & Record<string, (((unknown[] | null)[] | null)[] | null)[]>)[var8] = arg0;
        (arg0 as typeof arg0 & Record<string, (((unknown[] | null)[] | null)[] | null)[] | null>)[var7] = arg1;
        (arg0 as typeof arg0 & { priority: number }).priority = arg2;
        (method_7359 as ((arg0_2: typeof arg0) => void) & typeof method_7359)(arg0);
        var12++;
    };

    method_7356 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var7] === var10) {
            return null;
        } else {
            var11 = (var10 as typeof var10 & Record<string, Record<string, Record<number, unknown[][]>>>)[var7][var7];
            return (var10 as typeof var10 & Record<string, unknown>)[var7];
        }
    };

    method_7357 = () => {
        if (var11 === var10) {
            return null;
        } else {
            const var1 = var11;
            var11 = (var11 as typeof var11 & Record<string, Record<number, unknown[][]>>)[var7];
            return var1;
        }
    };

    method_7358 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var8] === var10) {
            return null;
        } else {
            return (var10 as typeof var10 & Record<string, unknown>)[var8];
        }
    };

    const var5: PriorityList = {
        // 780 obf: bootstrap.bgw.add
        add(arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) {
            const var1_2 = var10;
            for (let var2_2 = method_7356(); var2_2 !== null; var2_2 = method_7357()) {
                if (arg1 > (var2_2 as typeof var2_2 & { priority: number }).priority) {
                    (method_7355 as ((arg0_2: typeof arg0, arg1_2: typeof var2_2, arg2: typeof arg1) => void) & typeof method_7355)(
                        arg0,
                        var2_2,
                        arg1
                    );
                    if (var13 !== -1 && var12 > var13) {
                        const var3_2 = method_7358();
                        if ((var3_2 as { method_519: unknown }).method_519 !== undefined) {
                            (var3_2 as { method_519: () => void }).method_519();
                        }
                        (var3_2 as Record<string, () => void>)[var9]();
                    }
                    return true;
                }
            }
            if (var13 === -1 || var12 < var13) {
                (method_7355 as ((arg0_2: typeof arg0, arg1_2: typeof var10, arg2: typeof arg1) => void) & typeof method_7355)(
                    arg0,
                    var10,
                    arg1
                );
                return true;
            } else {
                return false;
            }
        },

        // 780 obf: bootstrap.bgw._bkr
        method_179(): void {
            for (let var1_2 = method_7356(); var1_2 !== null; var1_2 = method_7357()) {
                (var1_2 as typeof var1_2 & Record<string, () => void>)[var9]();
            }
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var7] = var10;
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var8] = var10;
            var12 = 0;
        },

        // 780 obf: bootstrap.bgw._blj
        method_515(): number {
            return var12;
        },

        // 780 obf: bootstrap.bgw._bll
        method_516(): boolean {
            return var12 === var13;
        },

        // 780 obf: bootstrap.bgw._blm
        method_517(arg0: number) {
            if (var12 === var13) {
                const var1 = method_7358();
                if (var1 !== null) {
                    return arg0 > (var1 as typeof var1 & { priority: number }).priority;
                }
            } else {
                return true;
            }
        },
        method_382: method_7356,
        method_383: method_7357,
        method_518: method_7358
    };

    method_7359 = (arg0: ((() => void) | null)[]): void => {
        if ((arg0 as typeof arg0 & Record<string, unknown>)[var9] !== undefined) {
            throw new Error('660 ');
        }
        (arg0 as typeof arg0 & Record<string, () => void>)[var9] = method_7360;
    };

    const method_7360 = function method_4136(this: Record<string, Record<string, unknown>> & Record<string, unknown>): void {
        this[var8][var7] = this[var7];
        this[var7][var8] = this[var8];
        (this[var8] as Record<string, unknown> | undefined) = undefined;
        (this[var7] as Record<string, unknown> | undefined) = undefined;
        var12--;
        (this[var9] as Record<string, unknown> | undefined) = undefined;
    };
    return var5;
};
