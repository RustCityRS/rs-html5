import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { HitmarkConstants } from './HitmarkConstants';

// 831 obf: bootstrap.bpz
export interface HitmarkType {
    // 831 obf: bootstrap.bpz._eww
    method_2001: () => boolean;

    // 831 obf: bootstrap.bpz._ewy
    method_2002: (arg0: boolean) => void;

    // 831 obf: bootstrap.bpz._zf
    method_2003: () => number;

    // 831 obf: bootstrap.bpz._exa
    method_502: () => number;

    // 831 obf: bootstrap.bpz._exc
    method_1604: () => unknown;

    // 831 obf: bootstrap.bpz._exd
    method_2004: () => number;

    // 831 obf: bootstrap.bpz._exf
    method_2005: () => number;

    // 831 obf: bootstrap.bpz._ebl
    method_2006: () => number;

    // 831 obf: bootstrap.bpz._exg
    method_1608: () => number;

    // 831 obf: bootstrap.bpz._exh
    method_2007: () => number;

    // 831 obf: bootstrap.bpz._exj
    method_2008: () => number;

    // 831 obf: bootstrap.bpz._exk
    method_2009: () => number;

    // 831 obf: bootstrap.bpz.decode
    decode: (arg0: Packet) => void;

    // 831 obf: bootstrap.bpz._exl
    method_1409: (arg0: number) => string;

    // 831 obf: bootstrap.bpz._exm
    method_2010: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bpz._exo
    method_2011: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bpz._exp
    method_2012: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bpz._exr
    method_2013: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bpz._exs
    method_2014: () => boolean;

    // 831 obf: bootstrap.bpz._exu
    method_2015: () => unknown;
}

// 831 obf: bootstrap.bpz
export const HitmarkType = (arg0: {
    // 831 obf: bootstrap._he
    myID: unknown;
    // 831 obf: bootstrap._hf
    myList: {
        method_1996: (arg0: number) => unknown;
        method_1997: () => unknown;
        method_1998: () => { method_1999: (arg0: number) => unknown } | { method_1875: (arg0: unknown, arg1: number) => unknown };
        list: (arg0: number) => unknown;
        method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2000: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7835: (arg0: Packet, arg1: number) => void;
    let method_7836: (arg0: unknown) => void;

    let var3: {
        // 831 obf: bootstrap._dur
        method_1996: (arg0: number) => unknown;

        // 831 obf: bootstrap._qm
        method_1997: () => unknown;

        // 831 obf: bootstrap._ql
        method_1998: () => { method_1999: (arg0: number) => unknown } | { method_1875: (arg0: unknown, arg1: number) => unknown };

        // 831 obf: bootstrap.list
        list: (arg0: number) => unknown;

        // 831 obf: bootstrap._rj
        method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 831 obf: bootstrap._duq
        method_2000: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        const var4: unknown = arg0.myID;
        var3 = arg0.myList;
    } else {
        throw new Error('144 ');
    }
    let var5 = false;

    let var6 = -1;

    let var7 = HitmarkConstants.field_2140;

    let var8 = HitmarkConstants.field_2141;

    let var9 = -1;
    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = 0;

    let var14 = 0;

    let var15 = -1;

    let var16 = '';
    let var17 = HitmarkConstants.field_2137;

    let var18 = 0;

    let var19 = 0;
    let var20 = 0;

    let var21: number[] | null = null;
    let var22 = -1;
    let var23 = -1;
    let var24 = 1;
    let var25 = 1;

    const var26 = {
        // 831 obf: bootstrap.bpz._eww
        method_2001(): boolean {
            return var5;
        },

        // 831 obf: bootstrap.bpz._ewy
        method_2002(arg0: boolean): void {
            var5 = arg0;
        },

        // 831 obf: bootstrap.bpz._zf
        method_2003(): number {
            return var6;
        },

        // 831 obf: bootstrap.bpz._exa
        method_502(): number {
            return var7;
        },

        // 831 obf: bootstrap.bpz._exc
        method_1604() {
            return var8;
        },

        // 831 obf: bootstrap.bpz._exd
        method_2004(): number {
            return var13;
        },

        // 831 obf: bootstrap.bpz._exf
        method_2005(): number {
            return var14;
        },

        // 831 obf: bootstrap.bpz._ebl
        method_2006(): number {
            return var15;
        },

        // 831 obf: bootstrap.bpz._exg
        method_1608(): number {
            return var17;
        },

        // 831 obf: bootstrap.bpz._exh
        method_2007(): number {
            return var18;
        },

        // 831 obf: bootstrap.bpz._exj
        method_2008(): number {
            return var19;
        },

        // 831 obf: bootstrap.bpz._exk
        method_2009(): number {
            return var20;
        },

        // 831 obf: bootstrap.bpz.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('145 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7835(arg0, var1_2);
            }
        },

        method_1409(arg0: number): string {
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

        method_2010(arg0: unknown) {
            if (var9 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1996(var9);
            if (var1 === null) {
                method_7836(arg0);
                var1 = var3.method_1996(var9);
            }
            return var1;
        },

        method_2011(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1996(var10);
            if (var1 === null) {
                method_7836(arg0);
                var1 = var3.method_1996(var10);
            }
            return var1;
        },

        method_2012(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1996(var11);
            if (var1 === null) {
                method_7836(arg0);
                var1 = var3.method_1996(var11);
            }
            return var1;
        },

        method_2013(arg0: unknown) {
            if (var12 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1996(var12);
            if (var1 === null) {
                method_7836(arg0);
                var1 = var3.method_1996(var12);
            }
            return var1;
        },

        method_2014(): boolean {
            return var21 !== null;
        }
    } as HitmarkType;

    const var27 = var26.decode;
    method_7835 = (arg0: Packet, arg1: number): void => {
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
            var13 = arg0.method_227();
        } else if (arg1 === 8) {
            var16 = arg0.method_241(true);
        } else if (arg1 === 9) {
            var8 = arg0.method_226();
        } else if (arg1 === 10) {
            var14 = arg0.method_227();
        } else if (arg1 === 11) {
            var15 = 0;
        } else if (arg1 === 12) {
            var17 = arg0.g1();
        } else if (arg1 === 13) {
            var18 = arg0.method_227();
        } else if (arg1 === 14) {
            var15 = arg0.method_226();
        } else if (arg1 === 16) {
            var19 = arg0.method_227();
            var20 = arg0.method_227();
        } else if (arg1 === 17 || arg1 === 18) {
            var23 = arg0.method_226();
            if (var23 === 65535) {
                var23 = -1;
            }
            var22 = arg0.method_226();
            if (var22 === 65535) {
                var22 = -1;
            }
            let var1 = -1;
            if (arg1 === 18) {
                var1 = arg0.method_226();
                if (var1 === 65535) {
                    var1 = -1;
                }
            }
            const var2 = arg0.g1();
            var21 = new Array<number>(var2 + 2);
            for (let var3 = 0; var3 <= var2; var3++) {
                var21[var3] = arg0.method_226();
                if (var21[var3] === 65535) {
                    var21[var3] = -1;
                }
            }
            var21[var2 + 1] = var1;
        } else if (arg1 === 19) {
            var24 = arg0.method_227();
        } else if (arg1 === 20) {
            var25 = arg0.method_227();
        }
    };

    const var28 = var26.method_1409;

    const var29 = var26.method_2010;

    const var30 = var26.method_2011;

    const var31 = var26.method_2012;

    const var32 = var26.method_2013;

    const var33 = var26.method_2014;
    var26.method_2015 = function method_4685() {
        if (var21 === null || var3.method_1997() === null) {
            return this;
        }
        let var1 = -1;
        if (var23 !== -1) {
            const var2 = (
                var3.method_1998() as (
                    { method_1999: (arg0: number) => unknown } | { method_1875: (arg0: unknown, arg1: number) => unknown }
                ) & {
                    method_1999: (arg0: number) => unknown;
                }
            ).method_1999(var23);
            if (var2 !== null && var2 !== undefined) {
                var1 = (var3.method_1997() as { getVarBitValue: (arg0: unknown) => number }).getVarBitValue(var2);
            }
        } else if (var22 !== -1) {
            const var3_2 = (
                var3.method_1998() as (
                    { method_1999: (arg0: number) => unknown } | { method_1875: (arg0: unknown, arg1: number) => unknown }
                ) & {
                    method_1875: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1875(VarDomainType.field_295, var22);
            if (var3_2 !== null && var3_2 !== undefined) {
                var1 = (var3.method_1997() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3_2);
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
    const var34 = var26.method_2015;
    method_7836 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1583();
        if (var9 >= 0 && var3.method_1996(var9) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var9, 0, Js5FetchPriority.field_1050);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_477(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_446();
                var3.method_2000(var5, var9);
            }
        }
        if (var10 >= 0 && var3.method_1996(var10) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_1050);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_477(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_446();
                var3.method_2000(var8, var10);
            }
        }
        if (var11 >= 0 && var3.method_1996(var11) === null) {
            const var9_2 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_1050);
            if (var9_2 !== null) {
                const var10_2 = RAWDecoder.method_477(var9_2 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_446();
                var3.method_2000(var11_2, var11);
            }
        }
        if (var12 >= 0 && var3.method_1996(var12) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_1050);
            if (var12_2 !== null) {
                const var13 = RAWDecoder.method_477(var12_2 as Packet);
                var1 = var13[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13[0].getWidth(), var13[0].getHeight(), var1, false);
                var14.method_446();
                var3.method_2000(var14, var12);
            }
        }
    };
    return var26;
};
