import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { HitmarkConstants } from '../game/runetek5/config/hitmarktype/HitmarkConstants';
import { Texture2D } from '../hal/render/textures/Texture2D';
import { RAWDecoder } from '../image/RAWDecoder';

// 789 obf: bootstrap.jo
export interface class_142 {
    // 789 obf: bootstrap.jo._eto
    method_2659: () => boolean;

    // 789 obf: bootstrap.jo._etp
    method_2660: (arg0: boolean) => void;

    // 789 obf: bootstrap.jo._xs
    method_2661: () => number;

    // 789 obf: bootstrap.jo._etq
    method_628: () => number;

    // 789 obf: bootstrap.jo._ets
    method_1489: () => unknown;

    // 789 obf: bootstrap.jo._etu
    method_2662: () => number;

    // 789 obf: bootstrap.jo._etv
    method_2663: () => number;

    // 789 obf: bootstrap.jo._dyy
    method_2664: () => number;

    // 789 obf: bootstrap.jo._etw
    method_1494: () => number;

    // 789 obf: bootstrap.jo._ety
    method_2665: () => number;

    // 789 obf: bootstrap.jo.decode
    decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.jo._etz
    method_931: (arg0: unknown) => string;

    // 789 obf: bootstrap.jo._eua
    method_2666: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.jo._eub
    method_2667: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.jo._eud
    method_2668: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.jo._eue
    method_2669: (arg0: unknown) => unknown;
}

// 789 obf: bootstrap.jo
export const class_142 = (arg0: {
    // 789 obf: bootstrap._hc
    myID: unknown;
    // 789 obf: bootstrap._he
    field_1624: {
        method_1866: (arg0: number) => unknown;
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7726: (arg0: Packet, arg1: number) => void;
    let method_7727: (arg0: unknown) => void;

    let var3: {
        // 789 obf: bootstrap._dtc
        method_1866: (arg0: number) => unknown;

        // 789 obf: bootstrap._qr
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 789 obf: bootstrap._dtb
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.field_1624 !== undefined) {
        const var4: unknown = arg0.myID;
        var3 = arg0.field_1624;
    } else {
        throw new Error('577 ');
    }
    let var5 = false;

    let var6 = -1;

    let var7 = HitmarkConstants.field_1513;

    let var8 = HitmarkConstants.field_1514;

    let var9 = -1;
    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = 0;

    let var14 = 0;

    let var15 = -1;

    let var16 = '';
    let var17 = HitmarkConstants.field_1510;

    let var18 = 0;

    const var19: class_142 = {
        // 789 obf: bootstrap.jo._eto
        method_2659(): boolean {
            return var5;
        },

        // 789 obf: bootstrap.jo._etp
        method_2660(arg0: boolean): void {
            var5 = arg0;
        },

        // 789 obf: bootstrap.jo._xs
        method_2661(): number {
            return var6;
        },

        // 789 obf: bootstrap.jo._etq
        method_628(): number {
            return var7;
        },

        // 789 obf: bootstrap.jo._ets
        method_1489() {
            return var8;
        },

        // 789 obf: bootstrap.jo._etu
        method_2662(): number {
            return var13;
        },

        // 789 obf: bootstrap.jo._etv
        method_2663(): number {
            return var14;
        },

        // 789 obf: bootstrap.jo._dyy
        method_2664(): number {
            return var15;
        },

        // 789 obf: bootstrap.jo._etw
        method_1494(): number {
            return var17;
        },

        // 789 obf: bootstrap.jo._ety
        method_2665(): number {
            return var18;
        },

        // 789 obf: bootstrap.jo.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('578 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7726(arg0, var1_2);
            }
        },

        method_931(arg0: unknown): string {
            let var1 = var16;
            while (true) {
                const var2 = var1.indexOf('%1');
                if (var2 < 0) {
                    break;
                }
                var1 = var1.slice(0, var2) + String(arg0) + var1.slice(var2 + 2);
            }
            return var1;
        },

        method_2666(arg0: unknown) {
            if (var9 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var9);
            if (var1 === null) {
                method_7727(arg0);
                var1 = var3.method_1866(var9);
            }
            return var1;
        },

        method_2667(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var10);
            if (var1 === null) {
                method_7727(arg0);
                var1 = var3.method_1866(var10);
            }
            return var1;
        },

        method_2668(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var11);
            if (var1 === null) {
                method_7727(arg0);
                var1 = var3.method_1866(var11);
            }
            return var1;
        },

        method_2669(arg0: unknown) {
            if (var12 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var12);
            if (var1 === null) {
                method_7727(arg0);
                var1 = var3.method_1866(var12);
            }
            return var1;
        }
    };

    const var20 = var19.decode;
    method_7726 = (arg0: Packet, arg1: number): void => {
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
            var13 = arg0.method_292();
        } else if (arg1 === 8) {
            var16 = arg0.method_305(true);
        } else if (arg1 === 9) {
            var8 = arg0.method_46();
        } else if (arg1 === 10) {
            var14 = arg0.method_292();
        } else if (arg1 === 11) {
            var15 = 0;
        } else if (arg1 === 12) {
            var17 = arg0.g1();
        } else if (arg1 === 13) {
            var18 = arg0.method_292();
        } else if (arg1 === 14) {
            var15 = arg0.method_46();
        }
    };

    const var21 = var19.method_931;

    const var22 = var19.method_2666;

    const var23 = var19.method_2667;

    const var24 = var19.method_2668;

    const var25 = var19.method_2669;
    method_7727 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1591();
        if (var9 >= 0 && var3.method_1866(var9) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var9, 0, Js5FetchPriority.field_210);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_231(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_182();
                var3.method_1867(var5, var9);
            }
        }
        if (var10 >= 0 && var3.method_1866(var10) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_210);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_231(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_182();
                var3.method_1867(var8, var10);
            }
        }
        if (var11 >= 0 && var3.method_1866(var11) === null) {
            const var9_2 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_210);
            if (var9_2 !== null) {
                const var10_2 = RAWDecoder.method_231(var9_2 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_182();
                var3.method_1867(var11_2, var11);
            }
        }
        if (var12 >= 0 && var3.method_1866(var12) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_210);
            if (var12_2 !== null) {
                const var13 = RAWDecoder.method_231(var12_2 as Packet);
                var1 = var13[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13[0].getWidth(), var13[0].getHeight(), var1, false);
                var14.method_182();
                var3.method_1867(var14, var12);
            }
        }
    };
    return var19;
};
