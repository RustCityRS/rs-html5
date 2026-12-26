import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';

// 822 obf: bootstrap.ns
export class class_124 {
    // 822 obf: bootstrap.ns._wtm
    readonly method_2504;

    // 822 obf: bootstrap.ns._wto
    readonly method_2505: () => number;

    // 822 obf: bootstrap.ns._wtp
    readonly method_2506;

    // 822 obf: bootstrap.ns._wtq
    readonly method_2507: () => number;

    // 822 obf: bootstrap.ns._wtr
    readonly method_2508;

    // 822 obf: bootstrap.ns.decode
    readonly decode: (arg0: Packet) => void;

    // 822 obf: bootstrap.ns._wtt
    readonly method_2509: (arg0: number) => number | undefined;

    // 822 obf: bootstrap.ns._wtu
    readonly method_2510: (arg0: number) => string | number | undefined;

    // 822 obf: bootstrap.ns._wtw
    readonly method_2511: (arg0: number) => boolean;

    // 822 obf: bootstrap.ns._wty
    readonly method_2512: (arg0: number) => number[] | undefined;

    // 822 obf: bootstrap.ns.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1645 ');
        }

        {
            const var2: unknown = arg0.myList;
        }
        let var3: {
            // 822 obf: bootstrap._hqe
            field_1527: string;
        };
        let var4: number;
        let var5: {
            // 822 obf: bootstrap._hqe
            field_1527: string;
        };
        let var6: number;
        let var7 = 0;
        let var8 = 'null';
        let var9: number[] | null = null;
        let var10: number[] | null = null;
        let var11 = 0;
        let var12: number[][] | null = null;
        const method_7874 = (
            arg0: {
                // 822 obf: bootstrap._jao
                g1: () => number;

                // 822 obf: bootstrap._jbw
                method_841: () => string | number;

                // 822 obf: bootstrap._jax
                g4s: () => number;

                // 822 obf: bootstrap._jar
                method_116: () => number;

                // 822 obf: bootstrap._jbe
                method_833: () => number;
            },
            arg1: number
        ): void => {
            let var1: ReturnType<typeof arg0.method_841>;

            if (arg1 === 1) {
                var4 = CP1252.method_373(arg0.g1());
            } else if (arg1 === 2) {
                var6 = CP1252.method_373(arg0.g1());
            } else if (arg1 === 3) {
                var8 = arg0.method_841() as string;
            } else if (arg1 === 4) {
                var7 = arg0.g4s();
            } else if (arg1 === 5 || arg1 === 6) {
                var11 = arg0.method_116();
                (var9 as number[] | Record<number, number> | null) = {};
                for (let var2 = 0; var2 < var11; var2++) {
                    const var3_2 = arg0.g4s();

                    if (arg1 === 5) {
                        var1 = arg0.method_841();
                    } else {
                        var1 = arg0.g4s();
                    }
                    var9![var3_2] = var1 as number;
                }
            } else if (arg1 === 7 || arg1 === 8) {
                const var4_2 = arg0.method_116();
                var11 = arg0.method_116();
                var10 = new Array<number>(var4_2);
                for (let var5_2 = 0; var5_2 < var11; var5_2++) {
                    const var6_2 = arg0.method_116();
                    if (arg1 === 7) {
                        var10[var6_2] = arg0.method_841() as number;
                    } else {
                        var10[var6_2] = arg0.g4s();
                    }
                }
            } else if (arg1 === 101) {
                var3 = ScriptVarType.getByID(arg0.method_833())!;
                if (var3 !== null) {
                    var4 = var3.field_1527.charCodeAt(0);
                }
            } else if (arg1 === 102) {
                var5 = ScriptVarType.getByID(arg0.method_833())!;
                if (var5 !== null) {
                    var6 = var5.field_1527.charCodeAt(0);
                }
            }
        };
        const method_7875 = (arg0: number) => {
            if (var10 !== null) {
                if (arg0 < 0 || arg0 >= var10.length) {
                    return undefined;
                } else {
                    return var10[arg0];
                }
            } else if (var9 !== null) {
                return var9[arg0];
            } else {
                return undefined;
            }
        };
        this.method_2504 = () => {
            return var3;
        };
        this.method_2505 = (): number => {
            return var4;
        };
        this.method_2506 = () => {
            return var5;
        };
        this.method_2507 = (): number => {
            return var6;
        };

        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1646 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7874(arg0, var1);
            }
        };
        this.method_2509 = (arg0: number) => {
            const var1 = method_7875(arg0);
            return var1 ?? var7;
        };
        this.method_2510 = (arg0: number) => {
            const var1 = method_7875(arg0);
            return var1 ?? var8;
        };
        this.method_2511 = (arg0: number): boolean => {
            if (var11 === 0) {
                return false;
            }
            if (var12 === null) {
                method_7877();
            }
            return var12![arg0] !== undefined;
        };
        this.method_2512 = (arg0: number) => {
            if (var11 === 0) {
                return undefined;
            }
            if (var12 === null) {
                method_7877();
            }
            return var12![arg0];
        };
        this.method_2508 = (): number => var11;
        const method_7877 = (): void => {
            (var12 as number[][] | Record<number, number[]> | null) = {};
            if (var10 !== null) {
                for (let var1 = 0; var1 < var10.length; var1++) {
                    if (var10[var1] === undefined) {
                        continue;
                    }
                    const var2 = var10[var1];
                    let var3: number[] = var12![var2];
                    if (var3 === undefined) {
                        var3 = new Array<number>(0);
                        var12![var2] = var3;
                    }
                    var3[var3.length] = var1;
                }
            } else if (var9 !== null) {
                for (const var4 in var9 as Record<string, unknown>) {
                    const var5: number = var9[var4];
                    let var6: number[] = var12![var5];
                    if (var6 === undefined) {
                        var6 = new Array<number>(0);
                        var12![var5] = var6;
                    }
                    (var6[var6.length] as number | string) = var4;
                }
            } else {
                throw new Error('1647 ');
            }
        };
    }
}
