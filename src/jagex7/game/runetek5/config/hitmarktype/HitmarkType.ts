import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { HitmarkConstants } from './HitmarkConstants';

// 854 obf: bootstrap.buc
export interface HitmarkType {
    // 854 obf: bootstrap.buc._etv
    method_3182: () => boolean;

    // 854 obf: bootstrap.buc._etx
    method_3178: (arg0: boolean) => void;

    // 854 obf: bootstrap.buc._yn
    method_2130: () => number;

    // 854 obf: bootstrap.buc._etz
    method_594: () => number;

    // 854 obf: bootstrap.buc._eub
    method_2125: () => unknown;

    // 854 obf: bootstrap.buc._euc
    method_2133: () => number;

    // 854 obf: bootstrap.buc._eue
    method_2134: () => number;

    // 854 obf: bootstrap.buc._dyp
    method_2136: () => number;

    // 854 obf: bootstrap.buc._euf
    method_3183: () => number;

    // 854 obf: bootstrap.buc._eug
    method_2135: () => number;

    // 854 obf: bootstrap.buc._euh
    method_2131: () => number;

    // 854 obf: bootstrap.buc._euj
    method_2132: () => number;

    // 854 obf: bootstrap.buc.decode
    decode: (arg0: Packet) => void;

    // 854 obf: bootstrap.buc._euk
    method_1339: (arg0: number) => string;

    // 854 obf: bootstrap.buc._eum
    method_2126: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.buc._eun
    method_2127: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.buc._euo
    method_2128: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.buc._eup
    method_2129: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.buc._eur
    method_2123: () => boolean;

    // 854 obf: bootstrap.buc._eus
    method_2124: () => unknown;
}

// 854 obf: bootstrap.buc
export const HitmarkType = (arg0: {
    // 854 obf: bootstrap._hh
    myID: unknown;
    // 854 obf: bootstrap._hj
    myList: {
        method_2438: (arg0: number) => unknown;
        method_2019: () => unknown;
        method_2020: () => { method_2021: (arg0: number) => unknown } | { method_2061: (arg0: unknown, arg1: number) => unknown };
        list: (arg0: number) => unknown;
        method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2439: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7891: (arg0: Packet, arg1: number) => void;
    let method_7892: (arg0: unknown) => void;

    let var3: {
        // 854 obf: bootstrap._dsg
        method_2438: (arg0: number) => unknown;

        // 854 obf: bootstrap._qm
        method_2019: () => unknown;

        // 854 obf: bootstrap._ql
        method_2020: () => { method_2021: (arg0: number) => unknown } | { method_2061: (arg0: unknown, arg1: number) => unknown };

        // 854 obf: bootstrap.list
        list: (arg0: number) => unknown;

        // 854 obf: bootstrap._rg
        method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 854 obf: bootstrap._dse
        method_2439: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        const var4: unknown = arg0.myID;
        var3 = arg0.myList;
    } else {
        throw new Error('1144 ');
    }
    let var5 = false;

    let var6 = -1;

    let var7 = HitmarkConstants.field_2311;

    let var8 = HitmarkConstants.field_2312;

    let var9 = -1;
    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = 0;

    let var14 = 0;

    let var15 = -1;

    let var16 = '';
    let var17 = HitmarkConstants.field_2308;

    let var18 = 0;

    let var19 = 0;
    let var20 = 0;

    let var21: number[] | null = null;
    let var22 = -1;
    let var23 = -1;
    let var24 = 1;
    let var25 = 1;

    const var26 = {
        // 854 obf: bootstrap.buc._etv
        method_3182(): boolean {
            return var5;
        },

        // 854 obf: bootstrap.buc._etx
        method_3178(arg0: boolean): void {
            var5 = arg0;
        },

        // 854 obf: bootstrap.buc._yn
        method_2130(): number {
            return var6;
        },

        // 854 obf: bootstrap.buc._etz
        method_594(): number {
            return var7;
        },

        // 854 obf: bootstrap.buc._eub
        method_2125() {
            return var8;
        },

        // 854 obf: bootstrap.buc._euc
        method_2133(): number {
            return var13;
        },

        // 854 obf: bootstrap.buc._eue
        method_2134(): number {
            return var14;
        },

        // 854 obf: bootstrap.buc._dyp
        method_2136(): number {
            return var15;
        },

        // 854 obf: bootstrap.buc._euf
        method_3183(): number {
            return var17;
        },

        // 854 obf: bootstrap.buc._eug
        method_2135(): number {
            return var18;
        },

        // 854 obf: bootstrap.buc._euh
        method_2131(): number {
            return var19;
        },

        // 854 obf: bootstrap.buc._euj
        method_2132(): number {
            return var20;
        },

        // 854 obf: bootstrap.buc.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1145 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7891(arg0, var1_2);
            }
        },

        method_1339(arg0: number): string {
            let var1 = var16;
            arg0 = Math.floor((arg0 * var24) / var25);
            while (true) {
                const var2 = var1.indexOf('%1');
                if (var2 < 0) {
                    break;
                }
                var1 = var1.slice(0, var2) + String(arg0) + var1.slice(var2 + 2);
            }
            return var1;
        },

        method_2126(arg0: unknown) {
            if (var9 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2438(var9);
            if (var1 === null) {
                method_7892(arg0);
                var1 = var3.method_2438(var9);
            }
            return var1;
        },

        method_2127(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2438(var10);
            if (var1 === null) {
                method_7892(arg0);
                var1 = var3.method_2438(var10);
            }
            return var1;
        },

        method_2128(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2438(var11);
            if (var1 === null) {
                method_7892(arg0);
                var1 = var3.method_2438(var11);
            }
            return var1;
        },

        method_2129(arg0: unknown) {
            if (var12 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2438(var12);
            if (var1 === null) {
                method_7892(arg0);
                var1 = var3.method_2438(var12);
            }
            return var1;
        },

        method_2123(): boolean {
            return var21 !== null;
        }
    } as HitmarkType;

    const var27 = var26.decode;
    method_7891 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var7 = arg0.g3();
            var5 = true;
        } else if (arg1 === 3) {
            var9 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            var10 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            var12 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            var13 = arg0.method_163();
        } else if (arg1 === 8) {
            var16 = arg0.method_111(true);
        } else if (arg1 === 9) {
            var8 = arg0.method_112();
        } else if (arg1 === 10) {
            var14 = arg0.method_163();
        } else if (arg1 === 11) {
            var15 = 0;
        } else if (arg1 === 12) {
            var17 = arg0.g1();
        } else if (arg1 === 13) {
            var18 = arg0.method_163();
        } else if (arg1 === 14) {
            var15 = arg0.method_112();
        } else if (arg1 === 16) {
            var19 = arg0.method_163();
            var20 = arg0.method_163();
        } else if (arg1 === 17 || arg1 === 18) {
            var23 = arg0.method_112();
            if (var23 === 65535) {
                var23 = -1;
            }
            var22 = arg0.method_112();
            if (var22 === 65535) {
                var22 = -1;
            }
            let var1 = -1;
            if (arg1 === 18) {
                var1 = arg0.method_112();
                if (var1 === 65535) {
                    var1 = -1;
                }
            }
            const var2 = arg0.g1();
            var21 = new Array<number>(var2 + 2);
            for (let var3 = 0; var3 <= var2; var3++) {
                var21[var3] = arg0.method_112();
                if (var21[var3] === 65535) {
                    var21[var3] = -1;
                }
            }
            var21[var2 + 1] = var1;
        } else if (arg1 === 19) {
            var24 = arg0.method_163();
        } else if (arg1 === 20) {
            var25 = arg0.method_163();
        }
    };

    const var28 = var26.method_1339;

    const var29 = var26.method_2126;

    const var30 = var26.method_2127;

    const var31 = var26.method_2128;

    const var32 = var26.method_2129;

    const var33 = var26.method_2123;
    var26.method_2124 = function method_4990() {
        if (var21 === null || var3.method_2019() === null) {
            return this;
        }
        let var1 = -1;
        if (var23 !== -1) {
            const var2 = (
                var3.method_2020() as (
                    { method_2021: (arg0: number) => unknown } | { method_2061: (arg0: unknown, arg1: number) => unknown }
                ) & {
                    method_2021: (arg0: number) => unknown;
                }
            ).method_2021(var23);
            if (var2 !== null && var2 !== undefined) {
                var1 = (var3.method_2019() as { getVarBitValue: (arg0: unknown) => number }).getVarBitValue(var2);
            }
        } else if (var22 !== -1) {
            const var3_2 = (
                var3.method_2020() as (
                    { method_2021: (arg0: number) => unknown } | { method_2061: (arg0: unknown, arg1: number) => unknown }
                ) & {
                    method_2061: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_2061(VarDomainType.field_1043, var22);
            if (var3_2 !== null && var3_2 !== undefined) {
                var1 = (var3.method_2019() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3_2);
            }
        }

        if (var1 < 0 || var1 >= var21.length - 1) {
            const var4 = var21[var21.length - 1];
            if (var4 !== -1) {
                return var3.list(var4);
            } else {
                return undefined;
            }
        }
        if (var21[var1] === -1) {
            return undefined;
        }
        return var3.list(var21[var1]);
    };
    const var34 = var26.method_2124;
    method_7892 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_2026();
        if (var9 >= 0 && var3.method_2438(var9) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var9, 0, Js5FetchPriority.field_463);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_569(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_315();
                var3.method_2439(var5, var9);
            }
        }
        if (var10 >= 0 && var3.method_2438(var10) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_463);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_569(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_315();
                var3.method_2439(var8, var10);
            }
        }
        if (var11 >= 0 && var3.method_2438(var11) === null) {
            const var9_2 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_463);
            if (var9_2 !== null) {
                const var10_2 = RAWDecoder.method_569(var9_2 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_315();
                var3.method_2439(var11_2, var11);
            }
        }
        if (var12 >= 0 && var3.method_2438(var12) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_463);
            if (var12_2 !== null) {
                const var13 = RAWDecoder.method_569(var12_2 as Packet);
                var1 = var13[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13[0].getWidth(), var13[0].getHeight(), var1, false);
                var14.method_315();
                var3.method_2439(var14, var12);
            }
        }
    };
    return var26;
};
