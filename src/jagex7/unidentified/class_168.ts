import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Texture2D } from '../hal/render/textures/Texture2D';
import { RAWDecoder } from '../image/RAWDecoder';
import { class_131 } from './class_131';

// 783 obf: bootstrap.yh
export interface class_168 {
    // 783 obf: bootstrap.yh._bev
    getID: () => unknown;

    // 783 obf: bootstrap.yh._dwq
    method_2315: () => number;

    // 783 obf: bootstrap.yh._dow
    method_1353: () => number;

    // 783 obf: bootstrap.yh._dwr
    method_1936: () => number;

    // 783 obf: bootstrap.yh._dwt
    method_2303: () => number;

    // 783 obf: bootstrap.yh._dwu
    method_2305: () => unknown;

    // 783 obf: bootstrap.yh.decode
    decode: (arg0: Packet) => void;

    // 783 obf: bootstrap.yh._dwv
    method_2300: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.yh._dww
    method_2299: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.yh._dwx
    method_2298: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.yh._dwz
    method_2297: (arg0: unknown) => unknown;
}

// 783 obf: bootstrap.yh
export const class_168 = (arg0: {
    // 783 obf: bootstrap._ha
    myID: unknown;
    // 783 obf: bootstrap._hc
    field_169: {
        method_1928: (arg0: number) => unknown;
        method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1929: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7749: (arg0: Packet, arg1: number) => void;
    let method_7750: (arg0: unknown) => void;

    let var3: {
        // 783 obf: bootstrap._drn
        method_1928: (arg0: number) => unknown;

        // 783 obf: bootstrap._qu
        method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 783 obf: bootstrap._drl
        method_1929: (arg0: Texture2D, arg1: number) => void;
    };
    let var4: unknown;

    if (arg0.myID !== undefined && arg0.field_169 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_169;
    } else {
        throw new Error('1008 ');
    }
    let var5 = 255;

    let var6 = 255;

    let var7 = -1;

    const var8 = -1;

    let var9 = class_131.field_2699;

    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = -1;

    const var14: class_168 = {
        // 783 obf: bootstrap.yh._bev
        getID() {
            return var4;
        },

        // 783 obf: bootstrap.yh._dwq
        method_2315(): number {
            return var5;
        },

        // 783 obf: bootstrap.yh._dow
        method_1353(): number {
            return var6;
        },

        // 783 obf: bootstrap.yh._dwr
        method_1936(): number {
            return var7;
        },

        // 783 obf: bootstrap.yh._dwt
        method_2303(): number {
            return var8;
        },

        // 783 obf: bootstrap.yh._dwu
        method_2305() {
            return var9;
        },

        // 783 obf: bootstrap.yh.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1009 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7749(arg0, var1_2);
            }
        },

        method_2300(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1928(var10);
            if (var1 === null) {
                method_7750(arg0);
                var1 = var3.method_1928(var10);
            }
            return var1;
        },

        method_2299(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1928(var11);
            if (var1 === null) {
                method_7750(arg0);
                var1 = var3.method_1928(var11);
            }
            return var1;
        },

        method_2298(arg0: unknown) {
            if (var12 < 0) {
                return var16(arg0);
            }
            let var1: unknown = var3.method_1928(var12);
            if (var1 === null) {
                method_7750(arg0);
                var1 = var3.method_1928(var12);
            }
            return var1;
        },

        method_2297(arg0: unknown) {
            if (var13 < 0) {
                return var17(arg0);
            }
            let var1: unknown = var3.method_1928(var13);
            if (var1 === null) {
                method_7750(arg0);
                var1 = var3.method_1928(var13);
            }
            return var1;
        }
    };

    const var15 = var14.decode;
    method_7749 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            arg0.method_171();
        } else if (arg1 === 2) {
            var5 = arg0.g1();
        } else if (arg1 === 3) {
            var6 = arg0.g1();
        } else if (arg1 === 4) {
            var7 = 0;
        } else if (arg1 === 5) {
            var9 = arg0.method_171();
        } else if (arg1 === 6) {
            arg0.method_171();
        } else if (arg1 === 7) {
            var10 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            var11 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            var12 = arg0.gSmart2or4null();
        } else if (arg1 === 10) {
            var13 = arg0.gSmart2or4null();
        } else if (arg1 === 11) {
            var7 = arg0.method_171();
        }
    };

    const var16 = var14.method_2300;

    const var17 = var14.method_2299;

    const var18 = var14.method_2298;

    const var19 = var14.method_2297;
    method_7750 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1844();
        if (var10 >= 0 && var3.method_1928(var10) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_393);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_172(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_184();
                var3.method_1929(var5, var10);
            }
        }
        if (var11 >= 0 && var3.method_1928(var11) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_393);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_172(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_184();
                var3.method_1929(var8, var11);
            }
        }
        if (var12 >= 0 && var3.method_1928(var12) === null) {
            const var9 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_393);
            if (var9 !== null) {
                const var10_2 = RAWDecoder.method_172(var9 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_184();
                var3.method_1929(var11_2, var12);
            }
        }
        if (var13 >= 0 && var3.method_1928(var13) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var13, 0, Js5FetchPriority.field_393);
            if (var12_2 !== null) {
                const var13_2 = RAWDecoder.method_172(var12_2 as Packet);
                var1 = var13_2[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13_2[0].getWidth(), var13_2[0].getHeight(), var1, false);
                var14.method_184();
                var3.method_1929(var14, var13);
            }
        }
    };
    return var14;
};
