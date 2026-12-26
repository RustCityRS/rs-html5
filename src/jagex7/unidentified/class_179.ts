import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';

// 789 obf: bootstrap.yk
export class class_179 {
    // 789 obf: bootstrap.yk._wcw
    readonly method_3214: () => number;

    // 789 obf: bootstrap.yk._wcx
    readonly method_3215: () => number;

    // 789 obf: bootstrap.yk._wcy
    readonly method_3216;

    // 789 obf: bootstrap.yk.decode
    readonly decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.yk._wda
    readonly method_3217: (arg0: number) => number | undefined;

    // 789 obf: bootstrap.yk._wdc
    readonly method_3218: (arg0: number) => string | number | undefined;

    // 789 obf: bootstrap.yk._wdd
    readonly method_3219: (arg0: number) => boolean;

    // 789 obf: bootstrap.yk._wde
    readonly method_3220: (arg0: number) => number[] | undefined;

    // 789 obf: bootstrap.yk.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('1327 ');
        }

        {
            const var2: unknown = arg0.field_1624;
        }
        let var3: number;
        let var4: number;
        let var5 = 0;
        let var6 = 'null';
        let var7: number[] | null = null;
        let var8: number[] | null = null;
        let var9 = 0;
        let var10: number[][] | null = null;
        const method_7763 = (
            arg0: {
                // 789 obf: bootstrap._ivn
                g1: () => number;

                // 789 obf: bootstrap._iwq
                method_305: () => string | number;

                // 789 obf: bootstrap._ivv
                g4s: () => number;

                // 789 obf: bootstrap._ivq
                method_46: () => number;
            },
            arg1: number
        ): void => {
            let var1: ReturnType<typeof arg0.method_305>;

            if (arg1 === 1) {
                var3 = CP1252.method_266(arg0.g1());
            } else if (arg1 === 2) {
                var4 = CP1252.method_266(arg0.g1());
            } else if (arg1 === 3) {
                var6 = arg0.method_305() as string;
            } else if (arg1 === 4) {
                var5 = arg0.g4s();
            } else if (arg1 === 5 || arg1 === 6) {
                var9 = arg0.method_46();
                (var7 as number[] | Record<number, number> | null) = {};
                for (let var2 = 0; var2 < var9; var2++) {
                    const var3_2 = arg0.g4s();

                    if (arg1 === 5) {
                        var1 = arg0.method_305();
                    } else {
                        var1 = arg0.g4s();
                    }
                    var7![var3_2] = var1 as number;
                }
            } else if (arg1 === 7 || arg1 === 8) {
                const var4_2 = arg0.method_46();
                var9 = arg0.method_46();
                var8 = new Array<number>(var4_2);
                for (let var5_2 = 0; var5_2 < var9; var5_2++) {
                    const var6_2 = arg0.method_46();
                    if (arg1 === 7) {
                        var8[var6_2] = arg0.method_305() as number;
                    } else {
                        var8[var6_2] = arg0.g4s();
                    }
                }
            }
        };
        const method_7764 = (arg0: number) => {
            if (var8 !== null) {
                if (arg0 < 0 || arg0 >= var8.length) {
                    return undefined;
                } else {
                    return var8[arg0];
                }
            } else if (var7 !== null) {
                return var7[arg0];
            } else {
                return undefined;
            }
        };
        this.method_3214 = () => {
            return var3;
        };
        this.method_3215 = () => {
            return var4;
        };

        this.decode = (arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._iwq
            method_305: () => string | number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;

            // 789 obf: bootstrap._ivq
            method_46: () => number;
        }): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1328 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7763(arg0, var1);
            }
        };
        this.method_3217 = (arg0: number) => {
            const var1 = method_7764(arg0);
            return var1 ?? var5;
        };
        this.method_3218 = (arg0: number) => {
            const var1 = method_7764(arg0);
            return var1 ?? var6;
        };
        this.method_3219 = (arg0: number): boolean => {
            if (var9 === 0) {
                return false;
            }
            if (var10 === null) {
                method_7766();
            }
            return var10![arg0] !== undefined;
        };
        this.method_3220 = (arg0: number) => {
            if (var9 === 0) {
                return undefined;
            }
            if (var10 === null) {
                method_7766();
            }
            return var10![arg0];
        };
        this.method_3216 = (): number => var9;
        const method_7766 = (): void => {
            (var10 as number[][] | Record<number, number[]> | null) = {};
            if (var8 !== null) {
                for (let var1 = 0; var1 < var8.length; var1++) {
                    if (var8[var1] === undefined) {
                        continue;
                    }
                    const var2 = var8[var1];
                    let var3: number[] = var10![var2];
                    if (var3 === undefined) {
                        var3 = new Array<number>(0);
                        var10![var2] = var3;
                    }
                    var3[var3.length] = var1;
                }
            } else if (var7 !== null) {
                for (const var4 in var7 as Record<string, unknown>) {
                    const var5: number = var7[var4];
                    let var6: number[] = var10![var5];
                    if (var6 === undefined) {
                        var6 = new Array<number>(0);
                        var10![var5] = var6;
                    }
                    (var6[var6.length] as number | string) = var4;
                }
            } else {
                throw new Error('1329 ');
            }
        };
    }
}
