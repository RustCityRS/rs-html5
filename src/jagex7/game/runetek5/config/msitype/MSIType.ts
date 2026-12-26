import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';

// 780 obf: bootstrap.bhc
export interface MSIType {
    // 780 obf: bootstrap.bhc._jrk
    method_2149: () => number;

    // 780 obf: bootstrap.bhc._jwa
    method_2227: () => number;

    // 780 obf: bootstrap.bhc._jwc
    method_1846: () => boolean;

    // 780 obf: bootstrap.bhc.decode
    decode: (arg0: Packet) => void;

    // 780 obf: bootstrap.bhc._jwe
    method_2164: (arg0: unknown, arg1: number, arg2: unknown) => unknown;
}

// 780 obf: bootstrap.bhc
export const MSIType = (arg0: {
    // 780 obf: bootstrap._gv
    myID: unknown;
    // 780 obf: bootstrap._gx
    field_2127: {
        method_2077: (arg0: number) => unknown;
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7618: (arg0: Packet, arg1: number) => void;

    let var2: {
        // 780 obf: bootstrap._dsj
        method_2077: (arg0: number) => unknown;

        // 780 obf: bootstrap._qt
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 780 obf: bootstrap._dsh
        method_2078: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.field_2127 !== undefined) {
        const var3: unknown = arg0.myID;
        var2 = arg0.field_2127;
    } else {
        throw new Error('957 ');
    }
    let var4: number;

    let var5: number;

    let var6 = false;

    const var7: MSIType = {
        // 780 obf: bootstrap.bhc._jrk
        method_2149(): number {
            return var4;
        },

        // 780 obf: bootstrap.bhc._jwa
        method_2227(): number {
            return var5;
        },

        // 780 obf: bootstrap.bhc._jwc
        method_1846(): boolean {
            return var6;
        },

        // 780 obf: bootstrap.bhc.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('958 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7618(arg0, var1_2);
            }
        },

        method_2164(arg0: unknown, arg1: number, arg2: unknown) {
            if (var4 === -1) {
                return undefined;
            }
            let var1 = var2.method_2077(var4);
            if (var1 === null) {
                const var2_2 = var2.method_1983();
                const var3 = var2_2.getFile(Js5Archive.JS5_SPRITES, var4, 0, Js5FetchPriority.field_574);
                if (var3 !== null) {
                    const var4_2 = RAWDecoder.method_699(var3 as Packet);
                    (var4_2[0] as { method_698: () => void }).method_698();
                    if (arg2) {
                        var4_2[0].method_586();
                    }
                    for (let var5 = 0; var5 < arg1; var5++) {
                        var4_2[0].method_587();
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
                    (var1 as { method_617: () => void }).method_617();
                    var2.method_2078(var1 as Texture2D, var4);
                }
            }
            return var1;
        }
    };

    const var8 = var7.decode;
    method_7618 = (arg0: Packet, arg1: number): void => {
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
