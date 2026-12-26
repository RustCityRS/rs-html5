import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';

// 780 obf: bootstrap.bax
export class class_6 {
    // 780 obf: bootstrap.bax._vod
    readonly method_2087: () => number;

    // 780 obf: bootstrap.bax._voe
    readonly method_2088: () => number;

    // 780 obf: bootstrap.bax._vof
    readonly method_2089;

    // 780 obf: bootstrap.bax.decode
    readonly decode: (arg0: Packet) => void;

    // 780 obf: bootstrap.bax._voh
    readonly method_2090: (arg0: number) => number | undefined;

    // 780 obf: bootstrap.bax._voi
    readonly method_2091: (arg0: number) => string | number | undefined;

    // 780 obf: bootstrap.bax._voj
    readonly method_2092: (arg0: number) => boolean;

    // 780 obf: bootstrap.bax._vok
    readonly method_2093: (arg0: number) => number[] | undefined;

    // 780 obf: bootstrap.bax.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('1501 ');
        }

        {
            const var2: unknown = arg0.field_2127;
        }
        let var3: number;
        let var4: number;
        let var5 = 0;
        let var6 = 'null';
        let var7: number[] | null = null;
        let var8: number[] | null = null;
        let var9 = 0;
        let var10: number[][] | null = null;
        const method_7595 = (
            arg0: {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._iur
                method_315: () => string | number;

                // 780 obf: bootstrap._itv
                g4s: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;
            },
            arg1: number
        ): void => {
            let var1: ReturnType<typeof arg0.method_315>;

            if (arg1 === 1) {
                var3 = CP1252.method_221(arg0.g1());
            } else if (arg1 === 2) {
                var4 = CP1252.method_221(arg0.g1());
            } else if (arg1 === 3) {
                var6 = arg0.method_315() as string;
            } else if (arg1 === 4) {
                var5 = arg0.g4s();
            } else if (arg1 === 5 || arg1 === 6) {
                var9 = arg0.method_69();
                (var7 as number[] | Record<number, number> | null) = {};
                for (let var2 = 0; var2 < var9; var2++) {
                    const var3_2 = arg0.g4s();

                    if (arg1 === 5) {
                        var1 = arg0.method_315();
                    } else {
                        var1 = arg0.g4s();
                    }
                    var7![var3_2] = var1 as number;
                }
            } else if (arg1 === 7 || arg1 === 8) {
                const var4_2 = arg0.method_69();
                var9 = arg0.method_69();
                var8 = new Array<number>(var4_2);
                for (let var5_2 = 0; var5_2 < var9; var5_2++) {
                    const var6_2 = arg0.method_69();
                    if (arg1 === 7) {
                        var8[var6_2] = arg0.method_315() as number;
                    } else {
                        var8[var6_2] = arg0.g4s();
                    }
                }
            }
        };
        const method_7596 = (arg0: number) => {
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
        this.method_2087 = () => {
            return var3;
        };
        this.method_2088 = () => {
            return var4;
        };

        this.decode = (arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._iur
            method_315: () => string | number;

            // 780 obf: bootstrap._itv
            g4s: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;
        }): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1502 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7595(arg0, var1);
            }
        };
        this.method_2090 = (arg0: number) => {
            const var1 = method_7596(arg0);
            return var1 ?? var5;
        };
        this.method_2091 = (arg0: number) => {
            const var1 = method_7596(arg0);
            return var1 ?? var6;
        };
        this.method_2092 = (arg0: number): boolean => {
            if (var9 === 0) {
                return false;
            }
            if (var10 === null) {
                method_7598();
            }
            return var10![arg0] !== undefined;
        };
        this.method_2093 = (arg0: number) => {
            if (var9 === 0) {
                return undefined;
            }
            if (var10 === null) {
                method_7598();
            }
            return var10![arg0];
        };
        this.method_2089 = (): number => var9;
        const method_7598 = (): void => {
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
                throw new Error('1503 ');
            }
        };
    }
}
