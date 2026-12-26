import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Texture2D } from '../hal/render/textures/Texture2D';
import { RAWDecoder } from '../image/RAWDecoder';
import { class_12 } from './class_12';

// 780 obf: bootstrap.fp
export interface class_117 {
    // 780 obf: bootstrap.fp._bfj
    getID: () => unknown;

    // 780 obf: bootstrap.fp._dxj
    method_2079: () => number;

    // 780 obf: bootstrap.fp._dpr
    method_1142: () => number;

    // 780 obf: bootstrap.fp._dxl
    method_2080: () => number;

    // 780 obf: bootstrap.fp._dxm
    method_2081: () => number;

    // 780 obf: bootstrap.fp._dxn
    method_2082: () => unknown;

    // 780 obf: bootstrap.fp.decode
    decode: (arg0: Packet) => void;

    // 780 obf: bootstrap.fp._dxp
    method_2083: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.fp._dxr
    method_2084: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.fp._dxt
    method_2085: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.fp._dxu
    method_2086: (arg0: unknown) => unknown;
}

// 780 obf: bootstrap.fp
export const class_117 = (arg0: {
    // 780 obf: bootstrap._gv
    myID: unknown;
    // 780 obf: bootstrap._gx
    field_2127: {
        method_2077: (arg0: number) => unknown;
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7593: (arg0: Packet, arg1: number) => void;
    let method_7594: (arg0: unknown) => void;

    let var3: {
        // 780 obf: bootstrap._dsj
        method_2077: (arg0: number) => unknown;

        // 780 obf: bootstrap._qt
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 780 obf: bootstrap._dsh
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };
    let var4: unknown;

    if (arg0.myID !== undefined && arg0.field_2127 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_2127;
    } else {
        throw new Error('732 ');
    }
    let var5 = 255;

    let var6 = 255;

    let var7 = -1;

    const var8 = -1;

    let var9 = class_12.field_2734;

    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = -1;

    const var14: class_117 = {
        // 780 obf: bootstrap.fp._bfj
        getID() {
            return var4;
        },

        // 780 obf: bootstrap.fp._dxj
        method_2079(): number {
            return var5;
        },

        // 780 obf: bootstrap.fp._dpr
        method_1142(): number {
            return var6;
        },

        // 780 obf: bootstrap.fp._dxl
        method_2080(): number {
            return var7;
        },

        // 780 obf: bootstrap.fp._dxm
        method_2081(): number {
            return var8;
        },

        // 780 obf: bootstrap.fp._dxn
        method_2082() {
            return var9;
        },

        // 780 obf: bootstrap.fp.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('733 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7593(arg0, var1_2);
            }
        },

        method_2083(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var10);
            if (var1 === null) {
                method_7594(arg0);
                var1 = var3.method_2077(var10);
            }
            return var1;
        },

        method_2084(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var11);
            if (var1 === null) {
                method_7594(arg0);
                var1 = var3.method_2077(var11);
            }
            return var1;
        },

        method_2085(arg0: unknown) {
            if (var12 < 0) {
                return var16(arg0);
            }
            let var1: unknown = var3.method_2077(var12);
            if (var1 === null) {
                method_7594(arg0);
                var1 = var3.method_2077(var12);
            }
            return var1;
        },

        method_2086(arg0: unknown) {
            if (var13 < 0) {
                return var17(arg0);
            }
            let var1: unknown = var3.method_2077(var13);
            if (var1 === null) {
                method_7594(arg0);
                var1 = var3.method_2077(var13);
            }
            return var1;
        }
    };

    const var15 = var14.decode;
    method_7593 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            arg0.method_69();
        } else if (arg1 === 2) {
            var5 = arg0.g1();
        } else if (arg1 === 3) {
            var6 = arg0.g1();
        } else if (arg1 === 4) {
            var7 = 0;
        } else if (arg1 === 5) {
            var9 = arg0.method_69();
        } else if (arg1 === 6) {
            arg0.method_69();
        } else if (arg1 === 7) {
            var10 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            var11 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            var12 = arg0.gSmart2or4null();
        } else if (arg1 === 10) {
            var13 = arg0.gSmart2or4null();
        } else if (arg1 === 11) {
            var7 = arg0.method_69();
        }
    };

    const var16 = var14.method_2083;

    const var17 = var14.method_2084;

    const var18 = var14.method_2085;

    const var19 = var14.method_2086;
    method_7594 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1983();
        if (var10 >= 0 && var3.method_2077(var10) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_574);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_699(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_617();
                var3.method_2078(var5, var10);
            }
        }
        if (var11 >= 0 && var3.method_2077(var11) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_574);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_699(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_617();
                var3.method_2078(var8, var11);
            }
        }
        if (var12 >= 0 && var3.method_2077(var12) === null) {
            const var9 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_574);
            if (var9 !== null) {
                const var10_2 = RAWDecoder.method_699(var9 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_617();
                var3.method_2078(var11_2, var12);
            }
        }
        if (var13 >= 0 && var3.method_2077(var13) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var13, 0, Js5FetchPriority.field_574);
            if (var12_2 !== null) {
                const var13_2 = RAWDecoder.method_699(var12_2 as Packet);
                var1 = var13_2[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13_2[0].getWidth(), var13_2[0].getHeight(), var1, false);
                var14.method_617();
                var3.method_2078(var14, var13);
            }
        }
    };
    return var14;
};
