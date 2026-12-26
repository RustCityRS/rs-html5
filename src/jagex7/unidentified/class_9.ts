import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Texture2D } from '../hal/render/textures/Texture2D';
import { RAWDecoder } from '../image/RAWDecoder';
import { class_40 } from './class_40';

// 789 obf: bootstrap.bbv
export interface class_9 {
    // 789 obf: bootstrap.bbv._ber
    getID: () => unknown;

    // 789 obf: bootstrap.bbv._dyx
    method_1490: () => number;

    // 789 obf: bootstrap.bbv._dpz
    method_1223: () => number;

    // 789 obf: bootstrap.bbv._dyy
    method_2664: () => number;

    // 789 obf: bootstrap.bbv._dyz
    method_3742: () => number;

    // 789 obf: bootstrap.bbv._dzb
    method_1506: () => unknown;

    // 789 obf: bootstrap.bbv.decode
    decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.bbv._dzd
    method_3743: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bbv._dzf
    method_3744: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bbv._dzh
    method_3745: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bbv._dzj
    method_3746: (arg0: unknown) => unknown;
}

// 789 obf: bootstrap.bbv
export const class_9 = (arg0: {
    // 789 obf: bootstrap._hc
    myID: unknown;
    // 789 obf: bootstrap._he
    field_1624: {
        method_1866: (arg0: number) => unknown;
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7829: (arg0: Packet, arg1: number) => void;
    let method_7830: (arg0: unknown) => void;

    let var3: {
        // 789 obf: bootstrap._dtc
        method_1866: (arg0: number) => unknown;

        // 789 obf: bootstrap._qr
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 789 obf: bootstrap._dtb
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };
    let var4: unknown;

    if (arg0.myID !== undefined && arg0.field_1624 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_1624;
    } else {
        throw new Error('546 ');
    }
    let var5 = 255;

    let var6 = 255;

    let var7 = -1;

    const var8 = -1;

    let var9 = class_40.field_4008;

    let var10 = -1;
    let var11 = -1;
    let var12 = -1;
    let var13 = -1;

    const var14: class_9 = {
        // 789 obf: bootstrap.bbv._ber
        getID() {
            return var4;
        },

        // 789 obf: bootstrap.bbv._dyx
        method_1490(): number {
            return var5;
        },

        // 789 obf: bootstrap.bbv._dpz
        method_1223(): number {
            return var6;
        },

        // 789 obf: bootstrap.bbv._dyy
        method_2664(): number {
            return var7;
        },

        // 789 obf: bootstrap.bbv._dyz
        method_3742(): number {
            return var8;
        },

        // 789 obf: bootstrap.bbv._dzb
        method_1506() {
            return var9;
        },

        // 789 obf: bootstrap.bbv.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('547 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7829(arg0, var1_2);
            }
        },

        method_3743(arg0: unknown) {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var10);
            if (var1 === null) {
                method_7830(arg0);
                var1 = var3.method_1866(var10);
            }
            return var1;
        },

        method_3744(arg0: unknown) {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.method_1866(var11);
            if (var1 === null) {
                method_7830(arg0);
                var1 = var3.method_1866(var11);
            }
            return var1;
        },

        method_3745(arg0: unknown) {
            if (var12 < 0) {
                return var16(arg0);
            }
            let var1: unknown = var3.method_1866(var12);
            if (var1 === null) {
                method_7830(arg0);
                var1 = var3.method_1866(var12);
            }
            return var1;
        },

        method_3746(arg0: unknown) {
            if (var13 < 0) {
                return var17(arg0);
            }
            let var1: unknown = var3.method_1866(var13);
            if (var1 === null) {
                method_7830(arg0);
                var1 = var3.method_1866(var13);
            }
            return var1;
        }
    };

    const var15 = var14.decode;
    method_7829 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            arg0.method_46();
        } else if (arg1 === 2) {
            var5 = arg0.g1();
        } else if (arg1 === 3) {
            var6 = arg0.g1();
        } else if (arg1 === 4) {
            var7 = 0;
        } else if (arg1 === 5) {
            var9 = arg0.method_46();
        } else if (arg1 === 6) {
            arg0.method_46();
        } else if (arg1 === 7) {
            var10 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            var11 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            var12 = arg0.gSmart2or4null();
        } else if (arg1 === 10) {
            var13 = arg0.gSmart2or4null();
        } else if (arg1 === 11) {
            var7 = arg0.method_46();
        }
    };

    const var16 = var14.method_3743;

    const var17 = var14.method_3744;

    const var18 = var14.method_3745;

    const var19 = var14.method_3746;
    method_7830 = (arg0: unknown): void => {
        let var1: ArrayBuffer;

        const var2 = var3.method_1591();
        if (var10 >= 0 && var3.method_1866(var10) === null) {
            const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.field_210);
            if (var3_2 !== null) {
                const var4 = RAWDecoder.method_231(var3_2 as Packet);
                var1 = var4[0].getRGBA() as ArrayBuffer;
                const var5: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                var5.method_182();
                var3.method_1867(var5, var10);
            }
        }
        if (var11 >= 0 && var3.method_1866(var11) === null) {
            const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.field_210);
            if (var6 !== null) {
                const var7 = RAWDecoder.method_231(var6 as Packet);
                var1 = var7[0].getRGBA() as ArrayBuffer;
                const var8: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                var8.method_182();
                var3.method_1867(var8, var11);
            }
        }
        if (var12 >= 0 && var3.method_1866(var12) === null) {
            const var9 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.field_210);
            if (var9 !== null) {
                const var10_2 = RAWDecoder.method_231(var9 as Packet);
                var1 = var10_2[0].getRGBA() as ArrayBuffer;
                const var11_2: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                var11_2.method_182();
                var3.method_1867(var11_2, var12);
            }
        }
        if (var13 >= 0 && var3.method_1866(var13) === null) {
            const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var13, 0, Js5FetchPriority.field_210);
            if (var12_2 !== null) {
                const var13_2 = RAWDecoder.method_231(var12_2 as Packet);
                var1 = var13_2[0].getRGBA() as ArrayBuffer;
                const var14: Texture2D = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var1, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var13_2[0].getWidth(), var13_2[0].getHeight(), var1, false);
                var14.method_182();
                var3.method_1867(var14, var13);
            }
        }
    };
    return var14;
};
