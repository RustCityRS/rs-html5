import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// 855 obf: bootstrap.bqp
export class EnumType {
    // 855 obf: bootstrap.bqp._xih
    readonly method_3783;

    // 855 obf: bootstrap.bqp._xij
    readonly method_3865: () => number;

    // 855 obf: bootstrap.bqp._xil
    readonly method_3781;

    // 855 obf: bootstrap.bqp._xin
    readonly method_3866: () => number;

    // 855 obf: bootstrap.bqp._xip
    readonly method_3786;

    // 855 obf: bootstrap.bqp.decode
    readonly decode: (arg0: Packet) => void;

    // 855 obf: bootstrap.bqp._xiq
    readonly method_3784: (arg0: number) => number | undefined;

    // 855 obf: bootstrap.bqp._xis
    readonly method_3782: (arg0: number) => string | number | undefined;

    // 855 obf: bootstrap.bqp._xit
    readonly method_3785: (arg0: number) => boolean;

    // 855 obf: bootstrap.bqp._xiv
    readonly method_3787: (arg0: number) => number[] | undefined;

    // 855 obf: bootstrap.bqp.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1715 ');
        }

        {
            const var2: unknown = arg0.myList;
        }
        let var3: {
            // 855 obf: bootstrap._hqy
            field_2168: string;
        };
        let var4: number;
        let var5: {
            // 855 obf: bootstrap._hqy
            field_2168: string;
        };
        let var6: number;
        let var7 = 0;
        let var8 = 'null';
        let var9: number[] | null = null;
        let var10: number[] | null = null;
        let var11 = 0;
        let var12: number[][] | null = null;
        const method_7952 = (
            arg0: {
                // 855 obf: bootstrap._jeg
                g1: () => number;

                // 855 obf: bootstrap._jfk
                method_661: () => string | number;

                // 855 obf: bootstrap._jeo
                g4s: () => number;

                // 855 obf: bootstrap._jei
                method_142: () => number;

                // 855 obf: bootstrap._jes
                method_652: () => number;
            },
            arg1: number
        ): void => {
            let var1: ReturnType<typeof arg0.method_661>;

            if (arg1 === 1) {
                var4 = CP1252.method_623(arg0.g1());
            } else if (arg1 === 2) {
                var6 = CP1252.method_623(arg0.g1());
            } else if (arg1 === 3) {
                var8 = arg0.method_661() as string;
            } else if (arg1 === 4) {
                var7 = arg0.g4s();
            } else if (arg1 === 5 || arg1 === 6) {
                var11 = arg0.method_142();
                (var9 as number[] | Record<number, number> | null) = {};
                for (let var2 = 0; var2 < var11; var2++) {
                    const var3_2 = arg0.g4s();

                    if (arg1 === 5) {
                        var1 = arg0.method_661();
                    } else {
                        var1 = arg0.g4s();
                    }
                    var9![var3_2] = var1 as number;
                }
            } else if (arg1 === 7 || arg1 === 8) {
                const var4_2 = arg0.method_142();
                var11 = arg0.method_142();
                var10 = new Array<number>(var4_2);
                for (let var5_2 = 0; var5_2 < var11; var5_2++) {
                    const var6_2 = arg0.method_142();
                    if (arg1 === 7) {
                        var10[var6_2] = arg0.method_661() as number;
                    } else {
                        var10[var6_2] = arg0.g4s();
                    }
                }
            } else if (arg1 === 101) {
                const var7_2: unknown = arg0.method_652();
                var3 = ScriptVarType.getByID(var7_2 as number)!;
                if (var3 !== null) {
                    var4 = var3.field_2168.charCodeAt(0);
                } else {
                    console.log('Null input type: ' + var7_2);
                }
            } else if (arg1 === 102) {
                const var8_2: unknown = arg0.method_652();
                var5 = ScriptVarType.getByID(var8_2 as number)!;
                if (var5 !== null) {
                    var6 = var5.field_2168.charCodeAt(0);
                } else {
                    console.log('Null output type: ' + var8_2);
                }
            }
        };
        const method_7953 = (arg0: number) => {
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
        this.method_3783 = () => {
            return var3;
        };
        this.method_3865 = (): number => {
            return var4;
        };
        this.method_3781 = () => {
            return var5;
        };
        this.method_3866 = (): number => {
            return var6;
        };

        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1716 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7952(arg0, var1);
            }
        };
        this.method_3784 = (arg0: number) => {
            const var1 = method_7953(arg0);
            return var1 ?? var7;
        };
        this.method_3782 = (arg0: number) => {
            const var1 = method_7953(arg0);
            return var1 ?? var8;
        };
        this.method_3785 = (arg0: number): boolean => {
            if (var11 === 0) {
                return false;
            }
            if (var12 === null) {
                method_7955();
            }
            return var12![arg0] !== undefined;
        };
        this.method_3787 = (arg0: number) => {
            if (var11 === 0) {
                return undefined;
            }
            if (var12 === null) {
                method_7955();
            }
            return var12![arg0];
        };
        this.method_3786 = (): number => var11;
        const method_7955 = (): void => {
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
                throw new Error('1717 ');
            }
        };
    }
}
