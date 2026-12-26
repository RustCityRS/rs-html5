import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';

// 789 obf: bootstrap.ti
export interface MSIType {
    // 789 obf: bootstrap.ti._jup
    method_1871: () => number;

    // 789 obf: bootstrap.ti._jzb
    method_2000: () => number;

    // 789 obf: bootstrap.ti._jzd
    method_1897: () => boolean;

    // 789 obf: bootstrap.ti.decode
    decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.ti._jze
    method_1889: (arg0: unknown, arg1: number, arg2: unknown) => unknown;
}

// 789 obf: bootstrap.ti
export const MSIType = (arg0: {
    // 789 obf: bootstrap._hc
    myID: unknown;
    // 789 obf: bootstrap._he
    field_1624: {
        method_1866: (arg0: number) => unknown;
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7683: (arg0: Packet, arg1: number) => void;

    let var2: {
        // 789 obf: bootstrap._dtc
        method_1866: (arg0: number) => unknown;

        // 789 obf: bootstrap._qr
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 789 obf: bootstrap._dtb
        method_1867: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.field_1624 !== undefined) {
        const var3: unknown = arg0.myID;
        var2 = arg0.field_1624;
    } else {
        throw new Error('772 ');
    }
    let var4: number;

    let var5: number;

    let var6 = false;

    const var7: MSIType = {
        // 789 obf: bootstrap.ti._jup
        method_1871(): number {
            return var4;
        },

        // 789 obf: bootstrap.ti._jzb
        method_2000(): number {
            return var5;
        },

        // 789 obf: bootstrap.ti._jzd
        method_1897(): boolean {
            return var6;
        },

        // 789 obf: bootstrap.ti.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('773 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7683(arg0, var1_2);
            }
        },

        method_1889(arg0: unknown, arg1: number, arg2: unknown) {
            if (var4 === -1) {
                return undefined;
            }
            let var1 = var2.method_1866(var4);
            if (var1 === null) {
                const var2_2 = var2.method_1591();
                const var3 = var2_2.getFile(Js5Archive.JS5_SPRITES, var4, 0, Js5FetchPriority.field_210);
                if (var3 !== null) {
                    const var4_2 = RAWDecoder.method_231(var3 as Packet);
                    (var4_2[0] as { method_230: () => void }).method_230();
                    if (arg2) {
                        var4_2[0].method_228();
                    }
                    for (let var5 = 0; var5 < arg1; var5++) {
                        var4_2[0].method_229();
                    }
                    const var6 = var4_2[0].getRGBA();
                    var1 = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var6,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var4_2[0].getWidth(), var4_2[0].getHeight(), var6, false);
                    (var1 as { method_182: () => void }).method_182();
                    var2.method_1867(var1 as Texture2D, var4);
                }
            }
            return var1;
        }
    };

    const var8 = var7.decode;
    method_7683 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var4 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var5 = arg0.g3();
        } else if (arg1 === 3) {
            var6 = true;
        } else if (arg1 === 4) {
            var4 = -1;
        }
    };

    return var7;
};
