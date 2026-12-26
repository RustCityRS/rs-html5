import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { HitmarkConstants } from '../game/runetek5/config/hitmarktype/HitmarkConstants';
import { Texture2D } from '../hal/render/textures/Texture2D';
import { RAWDecoder } from '../image/RAWDecoder';

// 780 obf: bootstrap.xm
export interface class_165 {
    // 780 obf: bootstrap.xm._erq
    method_2135: () => boolean;

    // 780 obf: bootstrap.xm._ert
    method_2136: (arg0: boolean) => void;

    // 780 obf: bootstrap.xm._yi
    method_2137: () => number;

    // 780 obf: bootstrap.xm._eru
    method_647: () => number;

    // 780 obf: bootstrap.xm._erv
    method_2138: () => unknown;

    // 780 obf: bootstrap.xm._erx
    method_2139: () => number;

    // 780 obf: bootstrap.xm._ery
    method_2140: () => number;

    // 780 obf: bootstrap.xm._dxl
    method_2080: () => number;

    // 780 obf: bootstrap.xm._esa
    method_2141: () => number;

    // 780 obf: bootstrap.xm._esb
    method_2142: () => number;

    // 780 obf: bootstrap.xm.decode
    decode: (arg0: Packet) => void;

    // 780 obf: bootstrap.xm._esd
    method_773: (arg0: unknown) => string;

    // 780 obf: bootstrap.xm._ese
    method_2143: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.xm._esg
    method_2144: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.xm._esh
    method_2145: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.xm._esj
    method_2146: (arg0: unknown) => unknown;
}

// 780 obf: bootstrap.xm
export const class_165 = (arg0: {
    // 780 obf: bootstrap._gv
    myID: unknown;
    // 780 obf: bootstrap._gx
    field_2127: {
        method_2077: (arg0: number) => unknown;
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7606: (arg0: Packet, arg1: number) => void;
    let method_7607: (arg0: unknown) => void;

    let var3: {
        // 780 obf: bootstrap._dsj
        method_2077: (arg0: number) => unknown;

        // 780 obf: bootstrap._qt
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 780 obf: bootstrap._dsh
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.field_2127 !== undefined) {
        const var4: unknown = arg0.myID;
        var3 = arg0.field_2127;
    } else {
        throw new Error('763 ');
    }
    let var5 = false;

    let var6 = -1;

    let var7 = HitmarkConstants.field_2746;

    let var8 = HitmarkConstants.field_2747;

    let var9 = -1;
    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = 0;

    let var14 = 0;

    let var15 = -1;

    let var16 = '';
    let var17 = HitmarkConstants.field_2743;

    let var18 = 0;

    const var19: class_165 = {
        // 780 obf: bootstrap.xm._erq
        method_2135(): boolean {
            return var5;
        },

        // 780 obf: bootstrap.xm._ert
        method_2136(arg0: boolean): void {
            var5 = arg0;
        },

        // 780 obf: bootstrap.xm._yi
        method_2137(): number {
            return var6;
        },

        // 780 obf: bootstrap.xm._eru
        method_647(): number {
            return var7;
        },

        // 780 obf: bootstrap.xm._erv
        method_2138() {
            return var8;
        },

        // 780 obf: bootstrap.xm._erx
        method_2139(): number {
            return var13;
        },

        // 780 obf: bootstrap.xm._ery
        method_2140(): number {
            return var14;
        },

        // 780 obf: bootstrap.xm._dxl
        method_2080(): number {
            return var15;
        },

        // 780 obf: bootstrap.xm._esa
        method_2141(): number {
            return var17;
        },

        // 780 obf: bootstrap.xm._esb
        method_2142(): number {
            return var18;
        },

        // 780 obf: bootstrap.xm.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('764 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7606(arg0, var1_2);
            }
        },

        method_773(arg0: unknown): string {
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

        method_2143(arg0: unknown) {
            if (var9 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var9);
            if (var1 === null) {
                method_7607(arg0);
                var1 = var3.method_2077(var9);
            }
            return var1;
        },

        method_2144(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var10);
            if (var1 === null) {
                method_7607(arg0);
                var1 = var3.method_2077(var10);
            }
            return var1;
        },

        method_2145(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var11);
            if (var1 === null) {
                method_7607(arg0);
                var1 = var3.method_2077(var11);
            }
            return var1;
        },

        method_2146(arg0: unknown) {
            if (var12 < 0) {
                return null;
            }
            let var1: unknown = var3.method_2077(var12);
            if (var1 === null) {
                method_7607(arg0);
                var1 = var3.method_2077(var12);
            }
            return var1;
        }
    };

    const var20 = var19.decode;
    method_7606 = (arg0: Packet, arg1: number): void => {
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
            var13 = arg0.method_302();
        } else if (arg1 === 8) {
            var16 = arg0.method_315(true);
        } else if (arg1 === 9) {
            var8 = arg0.method_69();
        } else if (arg1 === 10) {
            var14 = arg0.method_302();
        } else if (arg1 === 11) {
            var15 = 0;
        } else if (arg1 === 12) {
            var17 = arg0.g1();
        } else if (arg1 === 13) {
            var18 = arg0.method_302();
        } else if (arg1 === 14) {
            var15 = arg0.method_69();
        }
    };

    const var21 = var19.method_773;

    const var22 = var19.method_2143;

    const var23 = var19.method_2144;

    const var24 = var19.method_2145;

    const var25 = var19.method_2146;
    method_7607 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1983();
        if (var9 >= 0 && var3.method_2077(var9) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var9, 0, Js5FetchPriority.field_574);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_699(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_617();
                var3.method_2078(var5, var9);
            }
        }
        if (var10 >= 0 && var3.method_2077(var10) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_574);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_699(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_617();
                var3.method_2078(var8, var10);
            }
        }
        if (var11 >= 0 && var3.method_2077(var11) === null) {
            const var9_2 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_574);
            if (var9_2 !== null) {
                const var10_2 = RAWDecoder.method_699(var9_2 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_617();
                var3.method_2078(var11_2, var11);
            }
        }
        if (var12 >= 0 && var3.method_2077(var12) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_574);
            if (var12_2 !== null) {
                const var13 = RAWDecoder.method_699(var12_2 as Packet);
                var1 = var13[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13[0].getWidth(), var13[0].getHeight(), var1, false);
                var14.method_617();
                var3.method_2078(var14, var12);
            }
        }
    };
    return var19;
};
