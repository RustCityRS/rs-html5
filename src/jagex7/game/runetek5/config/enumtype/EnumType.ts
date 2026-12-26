import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// 858 obf: bootstrap.cau
export class EnumType {
    // 858 obf: bootstrap.cau._xhp
    readonly getInputType;

    // 858 obf: bootstrap.cau._xhq
    readonly getLegacyInputType: () => number;

    // 858 obf: bootstrap.cau._xhs
    readonly getOutputType;

    // 858 obf: bootstrap.cau._xht
    readonly getLegacyOutputType: () => number;

    // 858 obf: bootstrap.cau._xhu
    readonly getOutputCount;

    // 858 obf: bootstrap.cau.decode
    readonly decode: (arg0: Packet) => void;

    // 858 obf: bootstrap.cau._xhv
    readonly method_2526: (arg0: number) => number | string | undefined;

    // 858 obf: bootstrap.cau._xhx
    readonly method_2525: (arg0: number) => string | number | undefined;

    // 858 obf: bootstrap.cau._xhz
    readonly method_2527: (arg0: number) => boolean;

    // 858 obf: bootstrap.cau._xib
    readonly method_2528: (arg0: number) => number[] | undefined;

    // 858 obf: bootstrap.cau.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1790 ');
        }

        {
            const var2: unknown = arg0.myList;
        }
        let var3: {
            // 858 obf: bootstrap._hqj
            legacyChar: string;
        };
        let var4: number;
        let var5: {
            // 858 obf: bootstrap._hqj
            legacyChar: string;
        };
        let var6: number;
        let var7 = 0;
        let var8 = 'null';
        let var9: (string | number)[] | null = null;
        let var10: (string | number)[] | null = null;
        let var11 = 0;
        let var12: Record<string, number[]> | null = null;
        const method_6720 = (arg0: Packet, arg1: number): void => {
            let var1: string | number;

            if (arg1 === 1) {
                var4 = CP1252.decodeChar(arg0.g1());
            } else if (arg1 === 2) {
                var6 = CP1252.decodeChar(arg0.g1());
            } else if (arg1 === 3) {
                var8 = arg0.gjstr();
            } else if (arg1 === 4) {
                var7 = arg0.g4s();
            } else if (arg1 === 5 || arg1 === 6) {
                var11 = arg0.g2();
                (var9 as (string | number)[] | Record<number, string | number> | null) = {};
                for (let var2 = 0; var2 < var11; var2++) {
                    const var3_2 = arg0.g4s();

                    if (arg1 === 5) {
                        var1 = arg0.gjstr();
                    } else {
                        var1 = arg0.g4s();
                    }
                    var9![var3_2] = var1;
                }
            } else if (arg1 === 7 || arg1 === 8) {
                const var4_2 = arg0.g2();
                var11 = arg0.g2();
                var10 = new Array<string | number>(var4_2);
                for (let var5_2 = 0; var5_2 < var11; var5_2++) {
                    const var6_2 = arg0.g2();
                    if (arg1 === 7) {
                        var10[var6_2] = arg0.gjstr();
                    } else {
                        var10[var6_2] = arg0.g4s();
                    }
                }
            } else if (arg1 === 101) {
                const var7_2 = arg0.gSmart1or2();
                var3 = ScriptVarType.getByID(var7_2)!;
                if (var3 !== null) {
                    var4 = var3.legacyChar.charCodeAt(0);
                } else {
                    console.log('Null input type: ' + var7_2);
                }
            } else if (arg1 === 102) {
                const var8_2 = arg0.gSmart1or2();
                var5 = ScriptVarType.getByID(var8_2)!;
                if (var5 !== null) {
                    var6 = var5.legacyChar.charCodeAt(0);
                } else {
                    console.log('Null output type: ' + var8_2);
                }
            }
        };
        const method_6721 = (arg0: number) => {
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
        this.getInputType = () => {
            return var3;
        };
        this.getLegacyInputType = (): number => {
            return var4;
        };
        this.getOutputType = () => {
            return var5;
        };
        this.getLegacyOutputType = (): number => {
            return var6;
        };

        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1791 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_6720(arg0, var1);
            }
        };
        this.method_2526 = (arg0: number) => {
            const var1 = method_6721(arg0);
            return var1 ?? var7;
        };
        this.method_2525 = (arg0: number) => {
            const var1 = method_6721(arg0);
            return var1 ?? var8;
        };
        this.method_2527 = (arg0: number): boolean => {
            if (var11 === 0) {
                return false;
            }
            if (var12 === null) {
                method_6723();
            }
            return var12![arg0] !== undefined;
        };
        this.method_2528 = (arg0: number) => {
            if (var11 === 0) {
                return undefined;
            }
            if (var12 === null) {
                method_6723();
            }
            return var12![arg0];
        };
        this.getOutputCount = (): number => var11;
        const method_6723 = (): void => {
            var12 = {};
            if (var10 !== null) {
                for (let var1 = 0; var1 < var10.length; var1++) {
                    if (var10[var1] === undefined) {
                        continue;
                    }
                    const var2: string | number = var10[var1];
                    let var3: number[] = var12[var2];
                    if (var3 === undefined) {
                        var3 = new Array<number>(0);
                        var12[var2] = var3;
                    }
                    var3[var3.length] = var1;
                }
            } else if (var9 !== null) {
                for (const var4 in var9 as Record<string, unknown>) {
                    const var5: string | number = var9[var4];
                    let var6: number[] = var12[var5];
                    if (var6 === undefined) {
                        var6 = new Array<number>(0);
                        var12[var5] = var6;
                    }
                    (var6[var6.length] as number | string) = var4;
                }
            } else {
                throw new Error('1792 ');
            }
        };
    }
}
