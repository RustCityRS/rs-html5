// 858 obf: h.gsr
export class PriorityList {
    // 858 obf: h.gsr.add
    readonly add: (arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) => boolean;

    // 858 obf: h.gsr._yh
    readonly reset: () => void;

    // 858 obf: h.gsr._bum
    readonly getLength: () => number;

    // 858 obf: h.gsr._bun
    readonly method_6146: () => boolean;

    // 858 obf: h.gsr._buo
    readonly method_6147: (arg0: number) => boolean | undefined;

    // 858 obf: h.gsr._bup
    readonly getFirst: () => unknown;

    // 858 obf: h.gsr._bur
    readonly getNext: () => Record<number, unknown[][]> | null;

    // 858 obf: h.gsr._but
    readonly getPrevious: () => unknown;

    // 858 obf: h.gsr.<init>
    constructor(arg0?: {
        // 858 obf: h._buj
        field_8140: number;
        // 858 obf: h._buk
        field_8141: number;
    }) {
        let method_6942: () => unknown;
        let method_6943: () => Record<number, unknown[][]> | null;
        let method_6944: () => unknown;
        let method_6945: (arg0: ((() => void) | null)[]) => void;
        let var6 = 1;
        if (arg0 !== undefined && arg0.field_8140 !== undefined) {
            var6 = arg0.field_8140;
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
        if (arg0 !== undefined && arg0.field_8141 !== undefined) {
            var13 = arg0.field_8141;
        }
        const method_6941 = (
            arg0: (((unknown[] | null)[] | null)[] | null)[],
            arg1: (((unknown[] | null)[] | null)[] | null)[] | null,
            arg2: number
        ): void => {
            (arg1 as typeof arg1 & Record<string, Record<string, (((unknown[] | null)[] | null)[] | null)[]>>)[var8][var7] = arg0;
            (arg0 as typeof arg0 & Record<string, unknown>)[var8] = (arg1 as typeof arg1 & Record<string, unknown>)[var8];
            (arg1 as typeof arg1 & Record<string, (((unknown[] | null)[] | null)[] | null)[]>)[var8] = arg0;
            (arg0 as typeof arg0 & Record<string, (((unknown[] | null)[] | null)[] | null)[] | null>)[var7] = arg1;
            (arg0 as typeof arg0 & { priority: number }).priority = arg2;
            (method_6945 as ((arg0_2: typeof arg0) => void) & typeof method_6945)(arg0);
            var12++;
        };
        method_6942 = () => {
            if ((var10 as typeof var10 & Record<string, unknown>)[var7] === var10) {
                return null;
            } else {
                var11 = (var10 as typeof var10 & Record<string, Record<string, Record<number, unknown[][]>>>)[var7][var7];
                return (var10 as typeof var10 & Record<string, unknown>)[var7];
            }
        };
        method_6943 = () => {
            if (var11 === var10) {
                return null;
            } else {
                const var1 = var11;
                var11 = (var11 as typeof var11 & Record<string, Record<number, unknown[][]>>)[var7];
                return var1;
            }
        };
        method_6944 = () => {
            if ((var10 as typeof var10 & Record<string, unknown>)[var8] === var10) {
                return null;
            } else {
                return (var10 as typeof var10 & Record<string, unknown>)[var8];
            }
        };
        this.add = (arg0: (((unknown[] | null)[] | null)[] | null)[], arg1: number) => {
            const var1_2 = var10;
            for (let var2_2 = method_6942(); var2_2 !== null; var2_2 = method_6943()) {
                if (arg1 > (var2_2 as typeof var2_2 & { priority: number }).priority) {
                    (method_6941 as ((arg0_2: typeof arg0, arg1_2: typeof var2_2, arg2: typeof arg1) => void) & typeof method_6941)(
                        arg0,
                        var2_2,
                        arg1
                    );
                    if (var13 !== -1 && var12 > var13) {
                        const var3_2 = method_6944();
                        if ((var3_2 as { method_6148: unknown }).method_6148 !== undefined) {
                            (var3_2 as { method_6148: () => void }).method_6148();
                        }
                        (var3_2 as Record<string, () => void>)[var9]();
                    }
                    return true;
                }
            }
            if (var13 === -1 || var12 < var13) {
                (method_6941 as ((arg0_2: typeof arg0, arg1_2: typeof var10, arg2: typeof arg1) => void) & typeof method_6941)(
                    arg0,
                    var10,
                    arg1
                );
                return true;
            } else {
                return false;
            }
        };
        this.reset = () => {
            for (let var1_2 = method_6942(); var1_2 !== null; var1_2 = method_6943()) {
                (var1_2 as typeof var1_2 & Record<string, () => void>)[var9]();
            }
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var7] = var10;
            (var10 as typeof var10 & Record<string, Record<number, unknown[][]>>)[var8] = var10;
            var12 = 0;
        };
        this.getLength = () => {
            return var12;
        };
        this.method_6146 = () => {
            return var12 === var13;
        };
        this.method_6147 = (arg0: number) => {
            if (var12 === var13) {
                const var1 = method_6944();
                if (var1 !== null) {
                    return arg0 > (var1 as typeof var1 & { priority: number }).priority;
                }
            } else {
                return true;
            }
        };
        this.getFirst = method_6942;
        this.getNext = method_6943;
        this.getPrevious = method_6944;
        method_6945 = (arg0: ((() => void) | null)[]): void => {
            if ((arg0 as typeof arg0 & Record<string, unknown>)[var9] !== undefined) {
                throw new Error('3021 ');
            }
            (arg0 as typeof arg0 & Record<string, () => void>)[var9] = method_6946;
        };
        const method_6946 = function method_6249(this: Record<string, Record<string, unknown>> & Record<string, unknown>): void {
            this[var8][var7] = this[var7];
            this[var7][var8] = this[var8];
            (this[var8] as Record<string, unknown> | undefined) = undefined;
            (this[var7] as Record<string, unknown> | undefined) = undefined;
            var12--;
            (this[var9] as Record<string, unknown> | undefined) = undefined;
        };
    }
}
