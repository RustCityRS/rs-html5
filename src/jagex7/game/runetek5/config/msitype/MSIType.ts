import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';

// 783 obf: bootstrap.bto
export interface MSIType {
    // 783 obf: bootstrap.bto._jru
    method_2888: () => number;

    // 783 obf: bootstrap.bto._jwm
    method_2889: () => number;

    // 783 obf: bootstrap.bto._jwo
    method_1791: () => boolean;

    // 783 obf: bootstrap.bto.decode
    decode: (arg0: Packet) => void;

    // 783 obf: bootstrap.bto._jwp
    method_2890: (arg0: unknown, arg1: number, arg2: unknown) => unknown;
}

// 783 obf: bootstrap.bto
export const MSIType = (arg0: {
    // 783 obf: bootstrap._ha
    myID: unknown;
    // 783 obf: bootstrap._hc
    field_169: {
        method_1928: (arg0: number) => unknown;
        method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1929: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7617: (arg0: Packet, arg1: number) => void;

    let var2: {
        // 783 obf: bootstrap._drn
        method_1928: (arg0: number) => unknown;

        // 783 obf: bootstrap._qu
        method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 783 obf: bootstrap._drl
        method_1929: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.field_169 !== undefined) {
        const var3: unknown = arg0.myID;
        var2 = arg0.field_169;
    } else {
        throw new Error('1234 ');
    }
    let var4: number;

    let var5: number;

    let var6 = false;

    const var7: MSIType = {
        // 783 obf: bootstrap.bto._jru
        method_2888(): number {
            return var4;
        },

        // 783 obf: bootstrap.bto._jwm
        method_2889(): number {
            return var5;
        },

        // 783 obf: bootstrap.bto._jwo
        method_1791(): boolean {
            return var6;
        },

        // 783 obf: bootstrap.bto.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1235 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7617(arg0, var1_2);
            }
        },

        method_2890(arg0: unknown, arg1: number, arg2: unknown) {
            if (var4 === -1) {
                return undefined;
            }
            let var1 = var2.method_1928(var4);
            if (var1 === null) {
                const var2_2 = var2.method_1844();
                const var3 = var2_2.getFile(Js5Archive.JS5_SPRITES, var4, 0, Js5FetchPriority.field_393);
                if (var3 !== null) {
                    const var4_2 = RAWDecoder.method_172(var3 as Packet);
                    (var4_2[0] as { method_54: () => void }).method_54();
                    if (arg2) {
                        var4_2[0].method_42();
                    }
                    for (let var5 = 0; var5 < arg1; var5++) {
                        var4_2[0].method_43();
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
                    (var1 as { method_184: () => void }).method_184();
                    var2.method_1929(var1 as Texture2D, var4);
                }
            }
            return var1;
        }
    };

    const var8 = var7.decode;
    method_7617 = (arg0: Packet, arg1: number): void => {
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
