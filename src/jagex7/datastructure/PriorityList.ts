// 858 obf: bootstrap.le
export interface PriorityList {
    // 858 obf: bootstrap.le.add
    add: (arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) => boolean;

    // 858 obf: bootstrap.le._bff
    reset: () => void;

    // 858 obf: bootstrap.le._bme
    getLength: () => number;

    // 858 obf: bootstrap.le._bmg
    method_1013: () => boolean;

    // 858 obf: bootstrap.le._bmh
    method_1014: (arg0: number) => boolean | undefined;

    // 858 obf: bootstrap.le._bmi
    getFirst: () => unknown;

    // 858 obf: bootstrap.le._bmk
    getNext: () => Record<number, unknown[][]> | null;

    // 858 obf: bootstrap.le._bml
    getPrevious: () => unknown;
}

// 858 obf: bootstrap.le
export const PriorityList = (arg0?: {
    // 858 obf: bootstrap._bmb
    field_1028: number;
    // 858 obf: bootstrap._bmc
    field_1029: number;
}) => {
    let method_6478: () => unknown;
    let method_6479: () => Record<number, unknown[][]> | null;
    let method_6480: () => unknown;
    let method_6481: (arg0: ((() => void) | null)[]) => void;

    let var6 = 1;
    if (arg0 !== undefined && arg0.field_1028 !== undefined) {
        var6 = arg0.field_1028;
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
    if (arg0 !== undefined && arg0.field_1029 !== undefined) {
        var13 = arg0.field_1029;
    }

    const method_6477 = (
        arg0: (((unknown[] | null)[] | null)[] | null)[],
        arg1: (((unknown[] | null)[] | null)[] | null)[] | null,
        arg2: number
    ): void => {
        (arg1 as typeof arg1 & Record<string, Record<string, (((unknown[] | null)[] | null)[] | null)[]>>)[var8][var7] = arg0;
        (arg0 as typeof arg0 & Record<string, unknown>)[var8] = (arg1 as typeof arg1 & Record<string, unknown>)[var8];
        (arg1 as typeof arg1 & Record<string, (((unknown[] | null)[] | null)[] | null)[]>)[var8] = arg0;
        (arg0 as typeof arg0 & Record<string, (((unknown[] | null)[] | null)[] | null)[] | null>)[var7] = arg1;
        (arg0 as typeof arg0 & { priority: number }).priority = arg2;
        (method_6481 as ((arg0_2: typeof arg0) => void) & typeof method_6481)(arg0);
        var12++;
    };

    method_6478 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var7] === var10) {
            return null;
        } else {
            var11 = (var10 as typeof var10 & Record<string, Record<string, Record<number, unknown[][]>>>)[var7][var7];
            return (var10 as typeof var10 & Record<string, unknown>)[var7];
        }
    };

    method_6479 = () => {
        if (var11 === var10) {
            return null;
        } else {
            const var1 = var11;
            var11 = (var11 as typeof var11 & Record<string, Record<number, unknown[][]>>)[var7];
            return var1;
        }
    };

    method_6480 = () => {
        if ((var10 as typeof var10 & Record<string, unknown>)[var8] === var10) {
            return null;
        } else {
            return (var10 as typeof var10 & Record<string, unknown>)[var8];
        }
    };

    const var5: PriorityList = {
        // 858 obf: bootstrap.le.add
        add(arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) {
            const var1_2 = var10;
            for (let var2_2 = method_6478(); var2_2 !== null; var2_2 = method_6479()) {
                if (arg1 > (var2_2 as typeof var2_2 & { priority: number }).priority) {
                    (method_6477 as ((arg0_2: typeof arg0, arg1_2: typeof var2_2, arg2: typeof arg1) => void) & typeof method_6477)(
                        arg0,
                        var2_2,
                        arg1
                    );
                    if (var13 !== -1 && var12 > var13) {
                        const var3_2 = method_6480();
                        if ((var3_2 as { method_1015: unknown }).method_1015 !== undefined) {
                            (var3_2 as { method_1015: () => void }).method_1015();
                        }
                        (var3_2 as Record<string, () => void>)[var9]();
                    }
                    return true;
                }
            }
            if (var13 === -1 || var12 < var13) {
                (method_6477 as ((arg0_2: typeof arg0, arg1_2: typeof var10, arg2: typeof arg1) => void) & typeof method_6477)(
                    arg0,
                    var10,
                    arg1
                );
                return true;
            } else {
                return false;
            }
        },

        // 858 obf: bootstrap.le._bff
        reset(): void {
            for (let var1_2 = method_6478(); var1_2 !== null; var1_2 = method_6479()) {
                (var1_2 as typeof var1_2 & Record<string, () => void>)[var9]();
            }
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var7] = var10;
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var8] = var10;
            var12 = 0;
        },

        // 858 obf: bootstrap.le._bme
        getLength(): number {
            return var12;
        },

        // 858 obf: bootstrap.le._bmg
        method_1013(): boolean {
            return var12 === var13;
        },

        // 858 obf: bootstrap.le._bmh
        method_1014(arg0: number) {
            if (var12 === var13) {
                const var1 = method_6480();
                if (var1 !== null) {
                    return arg0 > (var1 as typeof var1 & { priority: number }).priority;
                }
            } else {
                return true;
            }
        },
        getFirst: method_6478,
        getNext: method_6479,
        getPrevious: method_6480
    };

    method_6481 = (arg0: ((() => void) | null)[]): void => {
        if ((arg0 as typeof arg0 & Record<string, unknown>)[var9] !== undefined) {
            throw new Error('891 ');
        }
        (arg0 as typeof arg0 & Record<string, () => void>)[var9] = method_6482;
    };

    const method_6482 = function method_3352(this: Record<string, Record<string, unknown>> & Record<string, unknown>): void {
        this[var8][var7] = this[var7];
        this[var7][var8] = this[var8];
        (this[var8] as Record<string, unknown> | undefined) = undefined;
        (this[var7] as Record<string, unknown> | undefined) = undefined;
        var12--;
        (this[var9] as Record<string, unknown> | undefined) = undefined;
    };
    return var5;
};
